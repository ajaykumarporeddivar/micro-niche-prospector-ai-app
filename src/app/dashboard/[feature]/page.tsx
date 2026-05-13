FILE: src/app/dashboard/[feature]/page.tsx
<<<
'use client'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent, Badge, Button, Input, Textarea, useToast } from '@/components/ui' // Added Textarea and useToast
import { AppHeader } from '@/components/layout'
import { formatDate } from '@/lib/utils' // Removed formatCurrency as it's not used
// ⚠ Import ONLY the MOCK arrays defined in your SPEC CONTRACT Entity Reference Table:
import { MOCK_ANALYSIS_REQUESTS, MOCK_NICHE_REPORTS } from '@/lib/data'
import { Search, Plus, Download, Eye, RefreshCw, Sparkles } from 'lucide-react'

export default function FeaturePage() {
  const params = useParams()
  const slug = (params.feature as string) ?? ''
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedAnalysisId, setSelectedAnalysisId] = useState<string | null>(null) // Used for detail view
  const { toast } = useToast() // For toast notifications

  // Niche Idea Intake form state
  const [rawInput, setRawInput] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [problemStatement, setProblemStatement] = useState('')
  const [initialKeywords, setInitialKeywords] = useState('')

  const handleNicheIdeaSubmit = () => {
    if (!rawInput) {
      toast({
        title: "Input required",
        description: "Please provide a raw niche idea.",
        variant: "destructive",
      })
      return
    }
    // Simulate submission - in a real app, this would send data to a backend
    console.log("Submitting new analysis request:", { rawInput, targetAudience, problemStatement, initialKeywords })
    toast({
      title: "Analysis Request Submitted!",
      description: "Your niche idea is pending analysis. Check the Analysis Dashboard.",
      variant: "success",
      action: <Button variant="ghost" onClick={() => window.location.href='/dashboard/analysis-dashboard'}>Go to Dashboard</Button>
    })
    // Clear form fields
    setRawInput('')
    setTargetAudience('')
    setProblemStatement('')
    setInitialKeywords('')
  }


  // ── Feature 1: Niche Idea Intake (/dashboard/niche-intake) ──────────────────────
  if (slug === 'niche-intake') {
    return (
      <div className="space-y-6">
        <AppHeader
          title="Niche Idea Intake"
          subtitle="Submit your raw ideas for AI-powered analysis"
        />
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Submit New Niche Analysis Request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="rawInput" className="block text-sm font-medium text-zinc-700 mb-1">Raw Niche Idea <span className="text-red-500">*</span></label>
              <Textarea
                id="rawInput"
                value={rawInput}
                onChange={e => setRawInput(e.target.value)}
                placeholder="e.g., AI tools for local bakeries to manage inventory and staff schedules."
                rows={4}
              />
            </div>
            <div>
              <label htmlFor="targetAudience" className="block text-sm font-medium text-zinc-700 mb-1">Target Audience</label>
              <Input
                id="targetAudience"
                type="text"
                value={targetAudience}
                onChange={e => setTargetAudience(e.target.value)}
                placeholder="e.g., Small bakery owners in metropolitan areas"
              />
            </div>
            <div>
              <label htmlFor="problemStatement" className="block text-sm font-medium text-zinc-700 mb-1">Problem Statement</label>
              <Textarea
                id="problemStatement"
                value={problemStatement}
                onChange={e => setProblemStatement(e.target.value)}
                placeholder="e.g., Bakery owners lack affordable, easy-to-use software tailored to their specific operational challenges, leading to inefficiencies."
                rows={3}
              />
            </div>
            <div>
              <label htmlFor="initialKeywords" className="block text-sm font-medium text-zinc-700 mb-1">Initial Keywords (comma-separated)</label>
              <Input
                id="initialKeywords"
                type="text"
                value={initialKeywords}
                onChange={e => setInitialKeywords(e.target.value)}
                placeholder="e.g., bakery software, inventory management, staff scheduling AI"
              />
            </div>
            <Button className="w-full" onClick={handleNicheIdeaSubmit}><Sparkles size={14} className="mr-1" /> Analyze Niche</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  // ── Feature 2: Analysis Dashboard (/dashboard/analysis-dashboard) ──────────────────────
  if (slug === 'analysis-dashboard') {
    const items = MOCK_ANALYSIS_REQUESTS.filter(i =>
      (!search || i.rawInput.toLowerCase().includes(search.toLowerCase()) || i.targetAudience?.toLowerCase().includes(search.toLowerCase())) &&
      (!statusFilter || i.status === statusFilter)
    )

    const selectedItem = selectedAnalysisId ? MOCK_ANALYSIS_REQUESTS.find(item => item.id === selectedAnalysisId) : null

    return (
      <div className="space-y-6">
        <AppHeader
          title="Analysis Dashboard"
          subtitle={`${items.length} analysis requests total`}
          actions={<Button size="sm" onClick={() => window.location.href='/dashboard/niche-intake'}><Plus size={14} className="mr-1" />Generate New Analysis</Button>}
        />
        <Card>
          <CardHeader>
            <div className="flex gap-3">
              <div className="relative flex-1 max-w-xs">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                <Input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search raw input or audience..."
                />
              </div>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-zinc-200 rounded-lg bg-white focus:outline-none"
              >
                <option value="">All statuses</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="ready">Ready</option>
                <option value="failed">Failed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-zinc-100">
                <tr className="text-left text-zinc-500 text-xs uppercase tracking-wide">
                  <th className="px-6 py-3">Raw Input</th>
                  <th className="px-6 py-3">Target Audience</th>
                  <th className="px-6 py-3">Keywords</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Created At</th>
                  <th className="px-6 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {items.map(item => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedAnalysisId(selectedAnalysisId === item.id ? null : item.id)}
                    className={`hover:bg-zinc-50 cursor-pointer transition-colors ${selectedAnalysisId === item.id ? 'bg-indigo-50' : ''}`}
                  >
                    <td className="px-6 py-3 font-medium text-zinc-900">{item.rawInput.length > 50 ? item.rawInput.substring(0, 47) + '...' : item.rawInput}</td>
                    <td className="px-6 py-3 text-zinc-500">{item.targetAudience || 'N/A'}</td>
                    <td className="px-6 py-3 text-zinc-700">{item.initialKeywords?.split(',').slice(0, 3).join(', ') || 'N/A'}</td>
                    <td className="px-6 py-3">
                      <Badge variant={
                        item.status === 'ready' ? 'success' :
                        item.status === 'pending' ? 'info' :
                        item.status === 'processing' ? 'warning' :
                        item.status === 'failed' ? 'error' : 'secondary'
                      }>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 text-zinc-400 text-xs">{formatDate(item.createdAt)}</td>
                    <td className="px-6 py-3">
                      <div className="flex gap-2">
                        {item.status === 'ready' && (
                          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); /* Link to specific report */ toast({ title: "View Report", description: `Navigating to report for ${item.rawInput}`, variant: "default" }) }}><Eye size={14} /></Button>
                        )}
                        {item.status === 'failed' && (
                          <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); toast({ title: "Re-analyzing", description: `Request for ${item.rawInput} re-submitted.`, variant: "info" }) }}><RefreshCw size={14} /></Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-3 border-t border-zinc-100 text-xs text-zinc-400">
              Showing {items.length} of {MOCK_ANALYSIS_REQUESTS.length} analysis requests
            </div>
          </CardContent>
        </Card>

        {selectedItem && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Analysis Request Details</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setSelectedAnalysisId(null)}><X size={20} /></Button>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-zinc-700">
                <div>
                  <h4 className="font-semibold text-zinc-900">Raw Input:</h4>
                  <p>{selectedItem.rawInput}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900">Target Audience:</h4>
                  <p>{selectedItem.targetAudience || 'N/A'}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900">Problem Statement:</h4>
                  <p>{selectedItem.problemStatement || 'N/A'}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900">Initial Keywords:</h4>
                  <p>{selectedItem.initialKeywords || 'N/A'}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900">Status:</h4>
                  <Badge variant={
                    selectedItem.status === 'ready' ? 'success' :
                    selectedItem.status === 'pending' ? 'info' :
                    selectedItem.status === 'processing' ? 'warning' :
                    selectedItem.status === 'failed' ? 'error' : 'secondary'
                  }>{selectedItem.status}</Badge>
                </div>
                <div className="text-zinc-400 text-xs">Created: {formatDate(selectedItem.createdAt)}</div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    )
  }

  // ── Feature 3: Niche Reports (/dashboard/niche-reports) ──────────────────────
  if (slug === 'niche-reports') {
    const items = MOCK_NICHE_REPORTS.filter(i =>
      !search || i.nicheTitle.toLowerCase().includes(search.toLowerCase()) || i.targetAudienceRefined.toLowerCase().includes(search.toLowerCase())
    )
    return (
      <div className="space-y-6">
        <AppHeader
          title="Niche Reports"
          subtitle={`${items.length} actionable niche reports`}
          actions={
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => toast({ title: "Exporting reports...", description: "Your reports are being prepared for download.", variant: "default" })}><Download size={14} className="mr-1" />Export</Button>
              <Button size="sm" onClick={() => window.location.href='/dashboard/niche-intake'}><Plus size={14} className="mr-1" />Generate New Report</Button>
            </div>
          }
        />
        <Card>
          <CardHeader>
            <div className="relative max-w-xs">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search reports..." />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-zinc-100">
                <tr className="text-left text-zinc-500 text-xs uppercase tracking-wide">
                  <th className="px-6 py-3">Niche Title</th>
                  <th className="px-6 py-3">Market Demand</th>
                  <th className="px-6 py-3">Competitive Saturation</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Created</th>
                  <th className="px-6 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-50">
                {items.map(item => (
                  <tr key={item.id} className="hover:bg-zinc-50 cursor-pointer" onClick={() => setSelectedAnalysisId(item.id)}> {/* Reusing selectedAnalysisId for simplicity, implying report detail modal */}
                    <td className="px-6 py-3 font-medium text-zinc-900">{item.nicheTitle}</td>
                    <td className="px-6 py-3 text-zinc-500">{item.marketDemandScore}%</td>
                    <td className="px-6 py-3 text-zinc-700">{item.competitiveSaturationScore}%</td>
                    <td className="px-6 py-3">
                      <Badge variant={
                        item.status === 'high_potential' ? 'success' :
                        item.status === 'low_potential' ? 'warning' :
                        item.status === 'draft' ? 'secondary' : 'info'
                      }>{item.status.replace(/_/g, ' ')}</Badge>
                    </td>
                    <td className="px-6 py-3 text-zinc-400 text-xs">{formatDate(item.createdAt)}</td>
                    <td className="px-6 py-3">
                      <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); toast({ title: "Viewing Report", description: `Opening report for ${item.nicheTitle}`, variant: "default" }) }}><Eye size={14} /></Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-3 border-t border-zinc-100 text-xs text-zinc-400">
              Showing {items.length} of {MOCK_NICHE_REPORTS.length} niche reports
            </div>
          </CardContent>
        </Card>

        {selectedAnalysisId && MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId) && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-3xl max-h-[90vh] overflow-auto">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.nicheTitle} Report</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => setSelectedAnalysisId(null)}><X size={20} /></Button>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-zinc-700">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-zinc-900">Market Demand Score:</h4>
                    <p>{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.marketDemandScore}%</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-zinc-900">Competitive Saturation Score:</h4>
                    <p>{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.competitiveSaturationScore}%</p>
                  </div>
                  <div className="col-span-2">
                    <h4 className="font-semibold text-zinc-900">Target Audience Refined:</h4>
                    <p>{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.targetAudienceRefined}</p>
                  </div>
                  <div className="col-span-2">
                    <h4 className="font-semibold text-zinc-900">Key Pain Points:</h4>
                    <p className="whitespace-pre-wrap">{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.keyPainPoints}</p>
                  </div>
                  <div className="col-span-2">
                    <h4 className="font-semibold text-zinc-900">Unique Value Proposition:</h4>
                    <p className="whitespace-pre-wrap">{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.uniqueValueProposition}</p>
                  </div>
                  <div className="col-span-2">
                    <h4 className="font-semibold text-zinc-900">Monetization Strategy:</h4>
                    <p className="whitespace-pre-wrap">{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.monetizationStrategy}</p>
                  </div>
                  <div className="col-span-2">
                    <h4 className="font-semibold text-zinc-900">Refined Keywords:</h4>
                    <p>{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.keywordsRefined}</p>
                  </div>
                  <div className="col-span-2">
                    <h4 className="font-semibold text-zinc-900">SWOT Analysis:</h4>
                    <p className="whitespace-pre-wrap">{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.swotAnalysis}</p>
                  </div>
                  <div className="col-span-2">
                    <h4 className="font-semibold text-zinc-900">Actionable Steps:</h4>
                    <p className="whitespace-pre-wrap">{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.actionableSteps}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-400 border-t border-zinc-100 pt-4 mt-4">
                  <span>Status: <Badge variant={
                    MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.status === 'high_potential' ? 'success' :
                    MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.status === 'low_potential' ? 'warning' :
                    MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.status === 'draft' ? 'secondary' : 'info'
                  }>{MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.status.replace(/_/g, ' ')}</Badge></span>
                  <span>Created: {formatDate(MOCK_NICHE_REPORTS.find(r => r.id === selectedAnalysisId)?.createdAt || '')}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    )
  }

  // ── Default: feature hub ──────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      <AppHeader title="Features" subtitle="Select