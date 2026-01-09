import { useState, useEffect } from 'react';
import { BookOpen, FileText, Gavel, Loader2, CheckCircle, Mic, LogOut, User as UserIcon } from 'lucide-react';
import { generateTranscript } from './lib/vertex';
import { auth } from './lib/firebase';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { Login } from './components/Login';

function App() {
  const [shorthand, setShorthand] = useState('acc prsnt adv arg bail appl crt hear');
  const [transcript, setTranscript] = useState('');
  const [status, setStatus] = useState<'idle' | 'generating' | 'review' | 'approved'>('idle');
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoadingAuth(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  const handleGenerate = async () => {
    if (!shorthand.trim()) return;

    setStatus('generating');
    try {
      const result = await generateTranscript(shorthand);
      setTranscript(result);
      setStatus('review');
    } catch (error) {
      console.error(error);
      alert('Failed to generate transcript');
      setStatus('idle');
    }
  };

  const handleApprove = () => {
    // Purely client-side approval state - no saving to DB
    setStatus('approved');
  };

  const handleLogout = () => {
    signOut(auth);
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-100">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-neutral-100 font-sans text-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Mic className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Saksham</h1>
            <p className="text-xs text-gray-500 font-medium">Judicial Transcription Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">{user.displayName || "Judicial Officer"}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
          <div className="h-8 w-8 bg-indigo-100 rounded-full flex items-center justify-center border border-indigo-200">
            <UserIcon className="w-4 h-4 text-indigo-700" />
          </div>
          <button
            onClick={handleLogout}
            className="p-2 ml-2 hover:bg-red-50 rounded-full text-gray-400 hover:text-red-600 transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">

        {/* Left Pane: Shorthand Input */}
        <div className="flex-1 flex flex-col border-r border-slate-200 bg-white p-6 relative">
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 text-lg font-medium text-gray-800">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              Digitized Shorthand
            </h2>
            <span className="text-xs text-slate-400">Input Source: Manual / OCR</span>
          </div>

          <textarea
            className="flex-1 w-full bg-slate-50 border border-slate-300 rounded-lg p-4 font-mono text-sm leading-relaxed resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400"
            placeholder="Enter shorthand text here..."
            value={shorthand}
            onChange={(e) => setShorthand(e.target.value)}
          />

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={status === 'generating' || !shorthand.trim()}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
            >
              {status === 'generating' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <FileText className="w-5 h-5" />
                  Generate Transcript
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Pane: Transcript Output */}
        <div className="flex-1 flex flex-col bg-slate-50 p-6 relative">
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 text-lg font-medium text-gray-800">
              <Gavel className="w-5 h-5 text-indigo-600" />
              Judicial Transcript
            </h2>
            <div className="flex gap-2">
              {status === 'review' && (
                <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded border border-amber-200">
                  Draft - Pending Approval
                </span>
              )}
              {status === 'approved' && (
                <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded border border-green-200">
                  <CheckCircle className="w-3 h-3" />
                  Approved
                </span>
              )}
            </div>
          </div>

          <div className="flex-1 w-full bg-white border border-slate-200 rounded-lg p-8 shadow-sm overflow-y-auto">
            {transcript ? (
              <div className="prose prose-slate max-w-none">
                {transcript.split('\n').map((line, i) => (
                  <p key={i} className="mb-4 text-justify font-serif text-gray-800 leading-7">
                    {line}
                  </p>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <Gavel className="w-16 h-16 mb-4 opacity-20" />
                <p>Ready to generate. Enter shorthand on the left to begin.</p>
              </div>
            )}
          </div>

          {status === 'review' && (
            <div className="mt-6 flex justify-end gap-3 animated-fade-in">
              <button
                onClick={() => setStatus('idle')}
                className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors"
              >
                Discard
              </button>
              <button
                onClick={handleApprove}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium shadow-md transition-all active:scale-95"
              >
                <CheckCircle className="w-5 h-5" />
                Approve
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 px-6 py-3 text-xs text-center text-gray-400">
        System generated output. Subject to protocol: <strong className="font-mono text-gray-500">Standard Judicial Model v1.0</strong>
      </footer>
    </div>
  );
}

export default App;
