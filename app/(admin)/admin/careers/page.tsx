'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Briefcase, Plus, Trash2, Loader2, MapPin, Clock, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const employmentTypes = ['full_time', 'part_time', 'contract']

export default function CareersManagement() {
  const [jobs, setJobs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const supabase = createClient()

  const [newJob, setNewJob] = useState({
    title: '',
    employment_type: 'full_time',
    location: 'Malappuram',
    description: '',
    requirements: [''],
    is_active: true
  })

  useEffect(() => {
    fetchJobs()
  }, [])

  async function fetchJobs() {
    setLoading(true)
    const { data } = await supabase
      .from('job_listings')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setJobs(data)
    setLoading(false)
  }

  const addRequirement = () => setNewJob({ ...newJob, requirements: [...newJob.requirements, ''] })
  const updateRequirement = (index: number, value: string) => {
    const newReqs = [...newJob.requirements]
    newReqs[index] = value
    setNewJob({ ...newJob, requirements: newReqs })
  }
  const removeRequirement = (index: number) => {
    const newReqs = newJob.requirements.filter((_, i) => i !== index)
    setNewJob({ ...newJob, requirements: newReqs })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    const { error } = await supabase
      .from('job_listings')
      .insert([{
        ...newJob,
        requirements: newJob.requirements.filter(r => r.trim() !== '')
      }])

    if (error) alert(error.message)
    else {
      setNewJob({ title: '', employment_type: 'full_time', location: 'Malappuram', description: '', requirements: [''], is_active: true })
      setIsAdding(false)
      fetchJobs()
    }
    setSubmitting(false)
  }

  async function toggleActive(id: string, currentStatus: boolean) {
    const { error } = await supabase
      .from('job_listings')
      .update({ is_active: !currentStatus })
      .match({ id })
    if (!error) fetchJobs()
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this job listing?')) return
    const { error } = await supabase.from('job_listings').delete().match({ id })
    if (!error) fetchJobs()
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold text-obsidian">Careers Management</h1>
          <p className="text-ash mt-1">Post and manage job openings for your team.</p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)} className="bg-royal-red hover:bg-royal-red-deep">
          {isAdding ? 'Cancel' : <span className="flex items-center gap-2"><Plus size={18} /> Post New Job</span>}
        </Button>
      </div>

      {isAdding && (
        <div className="bg-white p-8 rounded-lg border border-iron/10 shadow-lg animate-in slide-in-from-top-4 duration-300">
          <h2 className="text-xl font-display font-bold text-obsidian mb-6">Create New Job Listing</h2>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Job Title</label>
                <input required value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20" placeholder="e.g. Executive Sous Chef" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Type</label>
                <select value={newJob.employment_type} onChange={e => setNewJob({...newJob, employment_type: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20">
                  {employmentTypes.map(t => <option key={t} value={t}>{t.replace('_', ' ')}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Location</label>
                <input required value={newJob.location} onChange={e => setNewJob({...newJob, location: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20" placeholder="e.g. Malappuram" />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Description</label>
              <textarea required value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} className="w-full px-4 py-2 rounded border border-iron/20 h-32" placeholder="Describe the role and responsibilities..." />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-ash uppercase tracking-widest">Requirements</label>
                <button type="button" onClick={addRequirement} className="text-royal-red text-xs font-bold hover:underline">Add More</button>
              </div>
              {newJob.requirements.map((req, i) => (
                <div key={i} className="flex gap-2">
                  <input value={req} onChange={e => updateRequirement(i, e.target.value)} className="flex-1 px-4 py-2 rounded border border-iron/20" placeholder="Requirement text..." />
                  {newJob.requirements.length > 1 && (
                    <button type="button" onClick={() => removeRequirement(i)} className="text-ash hover:text-error"><Trash2 size={16} /></button>
                  )}
                </div>
              ))}
            </div>

            <Button type="submit" disabled={submitting} className="w-full md:w-auto px-12">
              {submitting ? 'Posting...' : 'Publish Job Listing'}
            </Button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="py-24 flex justify-center"><Loader2 className="animate-spin text-iron" size={48} /></div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-lg border border-iron/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-xl font-display font-bold text-obsidian">{job.title}</h3>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                    job.is_active ? "bg-green-100 text-green-700" : "bg-iron/50 text-ash"
                  )}>
                    {job.is_active ? 'Active' : 'Draft'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-4 text-xs text-ash font-medium uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><Clock size={14} /> {job.employment_type.replace('_', ' ')}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={14} /> {job.location}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => toggleActive(job.id, job.is_active)}
                  className="p-2 text-ash hover:text-obsidian transition-colors"
                  title={job.is_active ? "Deactivate" : "Activate"}
                >
                  {job.is_active ? <XCircle size={20} /> : <CheckCircle size={20} />}
                </button>
                <button onClick={() => handleDelete(job.id)} className="p-2 text-ash hover:text-error transition-colors"><Trash2 size={20} /></button>
              </div>
            </div>
          ))}
          {jobs.length === 0 && !isAdding && (
            <div className="py-24 text-center border-2 border-dashed border-iron/10 rounded-lg">
              <Briefcase className="mx-auto text-iron/20 mb-4" size={48} />
              <p className="text-ash font-display italic">No job listings found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
