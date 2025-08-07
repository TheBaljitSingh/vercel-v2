import React, { useState } from 'react';
import axios from 'axios';

const GitHubDeployForm = () => {
  const [repoUrl, setRepoUrl] = useState('');
  const [id, setId] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [view, setView] = useState('deploy'); // 'deploy' or 'status'
  const [statusId, setStatusId] = useState('');
  const [statusResult, setStatusResult] = useState(null);

  const handleDeploy = async (e) => {
    e.preventDefault();
    if (!repoUrl || !id) return alert('Fill in all fields');
    setIsUploading(true);

    try {
      const response = await axios.post('http://localhost:3000/deploy', { repoUrl, id });
      // Assuming response contains the deployed link or status
      alert(`Deployment initiated! ID: ${id}`);
    } catch (error) {
      alert("Failed to deploy. Try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleCheckStatus = async () => {
    if (!statusId) return alert("Enter project ID");

    try {
      const response = await axios.get(`http://localhost:3000/status/?id=${statusId}`);
      setStatusResult(response.data); // Expecting: { status, url, message }
    } catch (err) {
      setStatusResult({ error: "Not found or failed to fetch." });
    }
  };

  const generateId = () => Math.random().toString(36).substring(2, 7);

  const setTestProject = () => {
    setRepoUrl('https://github.com/TheBaljitSingh/invoice-generator');
    setId(generateId());
  };

  return (
    <div className="max-w-md w-full mx-auto mt-10 bg-gray-100 p-6 rounded-xl shadow-md">
      <div className="mb-6 flex justify-center space-x-4">
        <button
          onClick={() => setView('deploy')}
          className={`px-4 py-2 hover:cursor-pointer rounded ${view === 'deploy' ? 'bg-black text-white' : 'bg-white text-gray-800 border'}`}
        >
          Deploy Project
        </button>
        <button
          onClick={() => setView('status')}
          className={`px-4 py-2 hover:cursor-pointer rounded ${view === 'status' ? 'bg-black text-white' : 'bg-white text-gray-800 border'}`}
        >
          Check Status
        </button>
      </div>

      {/* DEPLOY FORM */}
      {view === 'deploy' && (
        <>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Deploy your React Repository</h2>
          <form onSubmit={handleDeploy} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GitHub Repository URL</label>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/yourname/yourrepo"
                className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <input
              type="text"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Project ID (e.g., 2ff2s)"
              className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <div className="flex items-center justify-between mt-1">
              <a
                href="https://github.com/TheBaljitSingh/invoice-generator"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:underline"
              >
                Want demo react project? click on Add &rarr;
              </a>

              <button
                type="button"
                onClick={setTestProject}
                className="px-4 py-2 rounded-md text-white font-medium bg-gray-900 hover:bg-gray-800"
              >
                Add
              </button>
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className={`px-4 py-2 rounded-md text-white font-medium w-full ${
                isUploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-gray-900 hover:bg-gray-800'
              }`}
            >
              {isUploading ? 'Deploying...' : 'Deploy'}
            </button>
          </form>
        </>
      )}

      {/* STATUS CHECK */}
      {view === 'status' && (
        <>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">Check Deployment Status</h2>
          <div className="space-y-3">
            <input
              type="text"
              value={statusId}
              onChange={(e) => setStatusId(e.target.value)}
              placeholder="Enter your Project ID"
              className="w-full px-4 py-2 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={handleCheckStatus}
              className="px-4 py-2 w-full rounded-md bg-gray-900 text-white hover:bg-gray-800"
            >
              Check Status
            </button>

            {statusResult && (
              <div className="mt-4 p-4 bg-white rounded shadow">
                {statusResult.error ? (
                  <p className="text-red-600">{statusResult.error}</p>
                ) : (
                  <>
                    <p><strong>Status:</strong> {statusResult.status}</p>
                    {statusResult.url && (
                      <p>
                        <strong>Live URL:</strong>{' '}
                        <a href={statusResult.url} target="_blank" className="text-blue-500 underline">
                          {statusResult.url}
                        </a>
                      </p>
                    )}
                    {statusResult.message && <p>{statusResult.message}</p>}
                  </>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default GitHubDeployForm;
