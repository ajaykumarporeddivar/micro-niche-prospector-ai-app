'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  MOCK_ANALYSIS_REQUESTS,
  MOCK_NICHE_REPORTS,
  RECENT_ACTIVITY,
  DEMO_USER,
  CHART_DATA,
  SPARKLINE_DATA,
  STATS, // Assuming STATS is an array of IStat
} from '@/lib/data';
import { formatDate } from '@/lib/utils'; // Assuming formatCurrency might not be needed for these specific stats
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
  Avatar,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Button,
  Input,
  StatCard,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui';
import { BarChart, Sparkline } from '@/components/charts';
import { AppHeader } from '@/components/layout';
import { Search, Download, Plus, RefreshCw, Eye } from 'lucide-react';
import { IAnalysisRequest, INicheReport, IUser } from '@/lib/data'; // Assuming these types are exported from data.ts

// Minimal types for assumed data from src/lib/data.ts not covered by SPEC CONTRACT
interface IStat {
  id: string;
  label: string;
  value: number;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  sparklineData: number[];
}

interface IActivity {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  action: string;
  time: string; // e.g., "5 minutes ago"
}

interface IChartData {
  labels: string[];
  weekly: number[];
}

// Ensure DEMO_USER has a name property for the header, as per prompt.
// If IUser from data.ts does not have name, extend it locally for display.
interface DemoUserWithName extends IUser {
  name: string;
}

const localDemoUser: DemoUserWithName = {
  ...DEMO_USER,
  name: DEMO_USER.email.split('@')[0], // Derive a name if not present
};


export default function DashboardPage() {
  const [selectedAnalysis, setSelectedAnalysis] = useState<IAnalysisRequest | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-clear toast messages
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const filteredAnalysisRequests = useMemo(() => {
    let filtered = MOCK_ANALYSIS_REQUESTS;

    if (filterStatus !== 'all') {
      filtered = filtered.filter(req => req.status === filterStatus);
    }

    if (searchQuery) {
      const lowerCaseQuery = searchQuery.toLowerCase();
      filtered = filtered.filter(
        req =>
          req.rawInput.toLowerCase().includes(lowerCaseQuery) ||
          req.targetAudience?.toLowerCase().includes(lowerCaseQuery) ||
          req.initialKeywords?.toLowerCase().includes(lowerCaseQuery)
      );
    }
    return filtered;
  }, [searchQuery, filterStatus]);

  const handleExportCSV = () => {
    const headers = [
      'ID',
      'Raw Input',
      'Target Audience',
      'Problem Statement',
      'Initial Keywords',
      'Status',
      'Created At',
    ];
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      headers.join(',') +
      '\n' +
      filteredAnalysisRequests
        .map(req =>
          [
            req.id,
            `"${req.rawInput.replace(/"/g, '""')}"`,
            `"${req.targetAudience?.replace(/"/g, '""') || ''}"`,
            `"${req.problemStatement?.replace(/"/g, '""') || ''}"`,
            `"${req.initialKeywords?.replace(/"/g, '""') || ''}"`,
            req.status,
            formatDate(new Date(req.createdAt)),
          ].join(',')
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'analysis_requests.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setToastMessage('Analysis requests exported successfully!');
  };

  const getStatusBadgeVariant = (status: IAnalysisRequest['status']) => {
    switch (status) {
      case 'pending':
        return 'warning';
      case 'processing':
        return 'info';
      case 'ready':
        return 'success';
      case 'failed':
        return 'danger';
      case 'cancelled':
        return 'muted';
      default:
        return 'muted';
    }
  };

  return (
    <>
      {/* SECTION 1: Header */}
      <AppHeader
        title="Dashboard"
        subtitle={`Good morning, ${localDemoUser.name}`}
        actions={
          <Button size="sm" href="/dashboard/niche-intake">
            <Plus className="mr-2 h-4 w-4" /> New Analysis
          </Button>
        }
      />

      {/* SECTION 2: KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {STATS.slice(0, 4).map(stat => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value.toLocaleString()}
            change={stat.change}
            changeType={stat.changeType}
            sparklineData={stat.sparklineData}
          />
        ))}
      </div>

      {/* SECTION 3: Chart + Activity Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Left: Bar Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Niche Analysis Overview</CardTitle>
            <p className="text-zinc-600 text-sm">Last 12 weeks</p>
          </CardHeader>
          <CardContent>
            <BarChart labels={CHART_DATA.labels} data={CHART_DATA.weekly} />
          </CardContent>
        </Card>

        {/* Right: Recent Activity */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {RECENT_ACTIVITY.slice(0, 5).map(activity => (
              <div key={activity.id} className="flex items-center gap-3 py-2 border-b border-zinc-50 last:border-0">
                <Avatar src={activity.userAvatar} alt={activity.userName} />
                <div className="flex-1">
                  <p className="text-sm text-zinc-900">{activity.action}</p>
                  <p className="text-xs text-zinc-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* SECTION 4: Main data table */}
      <Card className="mb-6">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle>All Analysis Requests</CardTitle>
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Search requests..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-64"
              icon={<Search className="h-4 w-4 text-zinc-400" />}
            />
            <Select onValueChange={setFilterStatus} defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="ready">Ready</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="mr-2 h-4 w-4" /> Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Raw Input</TableHead>
                <TableHead>Target Audience</TableHead>
                <TableHead>Keywords</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAnalysisRequests.slice(0, 10).map(request => (
                <TableRow
                  key={request.id}
                  onClick={() => setSelectedAnalysis(request)}
                  className={`cursor-pointer ${selectedAnalysis?.id === request.id ? 'bg-zinc-100' : ''}`}
                >
                  <TableCell className="max-w-[200px] truncate">{request.rawInput}</TableCell>
                  <TableCell>{request.targetAudience || 'N/A'}</TableCell>
                  <TableCell className="max-w-[150px] truncate">
                    {request.initialKeywords?.split(',').slice(0, 3).join(', ') || 'N/A'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(request.status)}>{request.status}</Badge>
                  </TableCell>
                  <TableCell>{formatDate(new Date(request.createdAt))}</TableCell>
                  <TableCell className="text-right">
                    {request.status === 'ready' && (
                      <Button variant="ghost" size="sm" href={`/dashboard/niche-reports?analysisId=${request.id}`}>
                        <Eye className="h-4 w-4 mr-1" /> View Report
                      </Button>
                    )}
                    {request.status === 'failed' && (
                      <Button variant="ghost" size="sm" onClick={() => setToastMessage(`Re-analyzing request ${request.id}...`)}>
                        <RefreshCw className="h-4 w-4 mr-1" /> Re-analyze
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-4 text-sm text-zinc-600">
            Showing {Math.min(filteredAnalysisRequests.length, 10)} of {filteredAnalysisRequests.length} results
          </div>
        </CardContent>
      </Card>

      {/* SECTION 5: Quick Actions row */}
      <div className="flex gap-4">
        <Button onClick={() => setToastMessage('Starting new niche idea workflow...')}>
          New Niche Idea
        </Button>
        <Button variant="secondary" onClick={() => setToastMessage('Initiating manual scan...')}>
          Run Manual Scan
        </Button>
        <Button variant="outline" onClick={() => setToastMessage('Generating bulk report...')}>
          Generate Bulk Report
        </Button>
        <Button variant="ghost" onClick={() => setToastMessage('Archiving old requests...')}>
          Archive Old Requests
        </Button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm shadow-lg z-50 animate-in fade-in-up">
          {toastMessage}
        </div>
      )}

      {/* Basic Modal for selected analysis details (or use Modal component if available) */}
      {selectedAnalysis && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-lg">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Analysis Request Details</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setSelectedAnalysis(null)}>
                <Plus className="h-4 w-4 rotate-45" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <p><strong>Raw Input:</strong> {selectedAnalysis.rawInput}</p>
                <p><strong>Target Audience:</strong> {selectedAnalysis.targetAudience || 'N/A'}</p>
                <p><strong>Problem Statement:</strong> {selectedAnalysis.problemStatement || 'N/A'}</p>
                <p><strong>Initial Keywords:</strong> {selectedAnalysis.initialKeywords || 'N/A'}</p>
                <p><strong>Status:</strong> <Badge variant={getStatusBadgeVariant(selectedAnalysis.status)}>{selectedAnalysis.status}</Badge></p>
                <p><strong>Created:</strong> {formatDate(new Date(selectedAnalysis.createdAt))}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}