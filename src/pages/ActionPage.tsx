import React, { useState, useEffect, useCallback } from 'react';
import { useActionContext } from '@/hooks/useActionContext';
import { useBucketFile } from '@/hooks/useBucketFile';
import { OutcomeButtons } from '@/components/action/OutcomeButtons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, AlertCircle, Beaker, Eye, MessageSquare } from 'lucide-react';
/**
 * Initial data for development/preview mode
 */
const INITIAL_DATA = {
  bucketId: 123456,
  folderId: 789012,
  path: '/documents/sample-document.pdf',
  remarks: '',
};
/**
 * PDF Document Reviewer Action App
 *
 * Professional enterprise-grade interface for human-in-the-loop PDF document review.
 * Integrates with UiPath Action Center for task management and Storage Buckets for secure file access.
 */
export function ActionPage() {
  const {
    taskData,
    formData,
    isReadOnly,
    hasActionCenterData,
    updateField,
    completeTask,
  } = useActionContext({
    initialData: INITIAL_DATA,
  });
  const { fetchFileContent, loading: fileLoading, error: fileError } = useBucketFile();
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [loadingPdf, setLoadingPdf] = useState(false);
  // Fetch PDF content when Action Center data is available
  const loadPdfDocument = useCallback(async () => {
    // Only proceed if we have Action Center data AND all required parameters
    if (!hasActionCenterData || !formData.bucketId || !formData.folderId || !formData.path) {
      console.log('[PDF Viewer] Waiting for Action Center data or missing required parameters');
      return;
    }
    setLoadingPdf(true);
    try {
      console.log('[PDF Viewer] Fetching PDF:', {
        bucketId: formData.bucketId,
        folderId: formData.folderId,
        path: formData.path,
      });
      const blob = await fetchFileContent({
        bucketId: Number(formData.bucketId),
        folderId: Number(formData.folderId),
        path: String(formData.path),
        expiryInMinutes: 60,
      });
      if (blob) {
        // Revoke previous URL to prevent memory leaks
        if (pdfUrl) {
          URL.revokeObjectURL(pdfUrl);
        }
        const url = URL.createObjectURL(blob);
        setPdfUrl(url);
        console.log('[PDF Viewer] PDF loaded successfully');
      }
    } catch (err) {
      console.error('[PDF Viewer] Failed to load PDF:', err);
    } finally {
      setLoadingPdf(false);
    }
  }, [hasActionCenterData, formData.bucketId, formData.folderId, formData.path, fetchFileContent, pdfUrl]);
  // Load PDF when Action Center data becomes available
  useEffect(() => {
    loadPdfDocument();
  }, [loadPdfDocument]);
  // Cleanup function to revoke object URL on unmount
  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);
  // Check if form is valid for submission
  const isFormValid = true; // Remarks are optional, so form is always valid
  // Handle remarks input change
  const handleRemarksChange = useCallback((value: string) => {
    updateField('remarks', value);
  }, [updateField]);
  // Handle task completion
  const handleCompleteTask = useCallback((outcome: string) => {
    console.log('[PDF Reviewer] Completing task:', { outcome, remarks: formData.remarks });
    completeTask(outcome);
  }, [completeTask, formData.remarks]);
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 md:py-10 lg:py-12">
          {/* Preview mode indicator */}
          {!hasActionCenterData && (
            <Alert className="mb-6 border-yellow-200 bg-yellow-50 dark:bg-yellow-950 dark:border-yellow-800">
              <Beaker className="h-4 w-4 text-yellow-600" />
              <AlertTitle className="text-yellow-800 dark:text-yellow-200">Preview Mode</AlertTitle>
              <AlertDescription className="text-yellow-700 dark:text-yellow-300">
                Displaying sample data. In Action Center, real task data will be shown.
              </AlertDescription>
            </Alert>
          )}
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-12 w-12 rounded-lg bg-blue-600 flex items-center justify-center">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                  {taskData?.title || 'PDF Document Review'}
                </h1>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  Review the document and provide your decision with optional remarks
                </p>
              </div>
            </div>
            {/* Document metadata */}
            {formData.path && (
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-medium">Document:</span> {formData.path}
              </div>
            )}
          </div>
          {/* Read-only notice */}
          {isReadOnly && (
            <Alert className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Read Only</AlertTitle>
              <AlertDescription>
                This task has already been completed and cannot be modified.
              </AlertDescription>
            </Alert>
          )}
          {/* Main content layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* PDF Viewer Panel - Takes up 2/3 of the width on large screens */}
            <div className="lg:col-span-2">
              <Card className="border border-gray-200 rounded-lg">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <Eye className="h-5 w-5 text-gray-500" />
                    <CardTitle className="text-lg font-medium text-gray-900 dark:text-gray-100">
                      Document Viewer
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  {/* Loading state */}
                  {(loadingPdf || fileLoading) && (
                    <div className="space-y-4">
                      <Skeleton className="h-8 w-full" />
                      <Skeleton className="h-96 w-full" />
                      <div className="flex justify-center">
                        <div className="text-sm text-gray-500">Loading document...</div>
                      </div>
                    </div>
                  )}
                  {/* Error state */}
                  {fileError && !loadingPdf && (
                    <Alert className="border-red-200 bg-red-50 dark:bg-red-950 dark:border-red-800">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertTitle className="text-red-800 dark:text-red-200">Error Loading Document</AlertTitle>
                      <AlertDescription className="text-red-700 dark:text-red-300">
                        {fileError}
                      </AlertDescription>
                    </Alert>
                  )}
                  {/* PDF iframe */}
                  {pdfUrl && !loadingPdf && !fileError && (
                    <div className="border border-gray-300 rounded-md overflow-hidden">
                      <iframe
                        src={pdfUrl}
                        className="w-full min-h-[70vh] border-0"
                        title="PDF Document"
                        sandbox="allow-scripts allow-same-origin"
                      />
                    </div>
                  )}
                  {/* Preview mode placeholder */}
                  {!hasActionCenterData && !pdfUrl && !loadingPdf && (
                    <div className="border border-gray-300 rounded-md bg-gray-50 dark:bg-gray-800 min-h-[70vh] flex items-center justify-center">
                      <div className="text-center text-gray-500 dark:text-gray-400">
                        <FileText className="h-16 w-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium mb-2">PDF Document Preview</p>
                        <p className="text-sm">Document will be displayed here when loaded from Action Center</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            {/* Review & Decision Panel - Takes up 1/3 of the width on large screens */}
            <div className="lg:col-span-1">
              <Card className="border border-gray-200 rounded-lg">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-gray-500" />
                    <CardTitle className="text-lg font-medium text-gray-900 dark:text-gray-100">
                      Review & Decision
                    </CardTitle>
                  </div>
                  <CardDescription className="text-gray-700 dark:text-gray-300">
                    Provide your assessment and decision
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Remarks input */}
                  <div>
                    <Label htmlFor="remarks" className="text-sm text-gray-700 dark:text-gray-300 mb-2 block">
                      Remarks
                    </Label>
                    <Textarea
                      id="remarks"
                      placeholder="Enter your comments about the document..."
                      value={formData.remarks || ''}
                      onChange={(e) => handleRemarksChange(e.target.value)}
                      disabled={isReadOnly}
                      className="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-md resize-none"
                      rows={6}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Optional: Add any observations or notes about your decision
                    </p>
                  </div>
                  {/* Outcome buttons */}
                  {!isReadOnly && (
                    <div className="pt-4 border-t border-gray-200">
                      <OutcomeButtons
                        outcomes={['Approve', 'Reject']}
                        onOutcome={handleCompleteTask}
                        disabled={!isFormValid}
                      />
                    </div>
                  )}
                  {/* Completion status for read-only tasks */}
                  {isReadOnly && (
                    <div className="pt-4 border-t border-gray-200">
                      <Alert>
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          Task completed. No further action required.
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
          {/* Footer */}
          <footer className="mt-12 pt-8 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">© Powered by UiPath</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
export default ActionPage;