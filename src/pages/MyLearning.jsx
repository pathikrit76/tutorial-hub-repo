import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  getUserSavedTutorials, 
  removeSavedTutorial,
  getUserPurchasedTutorials,
  getUserInProgressTutorials,
  getTutorialPages
} from '../utils/firebaseHelpers';
import { ArrowLeft, Bookmark, Trash2, ChevronRight, PlayCircle, BookOpen, Unlock } from 'lucide-react';

function MyLearning() {
  const { currentUser, userRole } = useAuth();
  const navigate = useNavigate();
  const [savedTutorials, setSavedTutorials] = useState([]);
  const [purchasedTutorials, setPurchasedTutorials] = useState([]);
  const [inProgressTutorials, setInProgressTutorials] = useState([]);
  const [activeTab, setActiveTab] = useState('in-progress');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!currentUser) return;
    const fetchLearningData = async () => {
      try {
        setLoading(true);
        setError('');
        
        const [saved, purchased, inProgress] = await Promise.all([
          getUserSavedTutorials(currentUser.uid, userRole),
          getUserPurchasedTutorials(currentUser.uid, userRole),
          getUserInProgressTutorials(currentUser.uid)
        ]);
        
        setSavedTutorials(saved);
        setPurchasedTutorials(purchased);
        setInProgressTutorials(inProgress);
      } catch (err) {
        console.error('Error loading learning data:', err);
        setError('Unable to load your learning dashboard. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchLearningData();
  }, [currentUser, userRole]);

  const handleRemove = async (tutorialId) => {
    if (!currentUser) return;
    try {
      await removeSavedTutorial(currentUser.uid, tutorialId, userRole);
      setSavedTutorials((prev) => prev.filter((tutorial) => tutorial.id !== tutorialId));
    } catch (err) {
      console.error('Error removing saved tutorial:', err);
      setError('Unable to remove this tutorial from your learning list. Please try again.');
    }
  };

  if (!currentUser) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-300 mb-4">Please sign in to view your learning dashboard.</p>
        <button
          onClick={() => navigate('/login')}
          className="btn btn-primary"
        >
          Go to Login
        </button>
      </div>
    );
  }

  // Helper to render active tab content
  const renderTabContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      );
    }

    if (activeTab === 'in-progress') {
      return (
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">In Progress Tutorials</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Tutorials you have actively started reading and completed sections in.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-300 text-sm font-medium">
              <PlayCircle className="w-5 h-5" />
              {inProgressTutorials.length} active
            </div>
          </div>

          {inProgressTutorials.length === 0 ? (
            <div className="text-center py-12 text-gray-600 dark:text-gray-300">
              <p className="mb-4">You don't have any tutorials in progress.</p>
              <Link to="/tutorials" className="btn btn-primary">
                Browse Tutorials
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {inProgressTutorials.map((tutorial) => {
                const sections = getTutorialPages(tutorial);
                const totalSections = sections.length || 1;
                const completedSections = tutorial.progress?.completedSections?.length || 0;
                const percent = Math.min(100, Math.round((completedSections / totalSections) * 100));

                return (
                  <div key={tutorial.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white dark:bg-gray-800 shadow-sm transition-all hover:shadow-md">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-300 mb-2">
                          <PlayCircle className="w-4 h-4" />
                          In Progress
                        </span>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {tutorial.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                          {tutorial.description || 'No description available.'}
                        </p>
                        
                        {/* Progress Bar */}
                        <div className="mt-4 max-w-md">
                          <div className="flex justify-between text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                            <span>Progress</span>
                            <span>{percent}% ({completedSections}/{totalSections} sections)</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-primary-600 h-full rounded-full transition-all duration-500" 
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center sm:self-center">
                        <Link
                          to={`/tutorial/${tutorial.id}`}
                          className="btn btn-primary px-5 py-2 flex items-center gap-2"
                        >
                          Resume
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'saved') {
      return (
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Saved Tutorials</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Your bookmarked tutorials are stored here so you can return to them later.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-300 text-sm font-medium">
              <Bookmark className="w-5 h-5" />
              {savedTutorials.length} saved
            </div>
          </div>

          {savedTutorials.length === 0 ? (
            <div className="text-center py-12 text-gray-600 dark:text-gray-300">
              <p className="mb-4">You haven't saved any tutorials yet.</p>
              <Link to="/tutorials" className="btn btn-primary">
                Explore Tutorials
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {savedTutorials.map((tutorial) => (
                <div key={tutorial.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white dark:bg-gray-800 shadow-sm transition-all hover:shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-300 mb-2">
                        <Bookmark className="w-4 h-4" />
                        Bookmarked
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {tutorial.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                        {tutorial.description || 'No description available.'}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">{tutorial.category || 'General'}</span>
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">{tutorial.isPremium ? 'Premium' : 'Free'}</span>
                      </div>
                    </div>
                    <div className="flex flex-row sm:flex-col gap-2 items-center sm:items-end">
                      <Link
                        to={`/tutorial/${tutorial.id}`}
                        className="btn btn-primary px-4 py-2"
                      >
                        Continue
                      </Link>
                      <button
                        onClick={() => handleRemove(tutorial.id)}
                        className="btn btn-secondary px-4 py-2 flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (activeTab === 'purchased') {
      return (
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Purchased Tutorials</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Premium tutorials that you have fully purchased and unlocked.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-300 text-sm font-medium">
              <Unlock className="w-5 h-5" />
              {purchasedTutorials.length} purchased
            </div>
          </div>

          {purchasedTutorials.length === 0 ? (
            <div className="text-center py-12 text-gray-600 dark:text-gray-300">
              <p className="mb-4">You haven't purchased any premium tutorials yet.</p>
              <Link to="/tutorials" className="btn btn-primary">
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {purchasedTutorials.map((tutorial) => (
                <div key={tutorial.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 bg-white dark:bg-gray-800 shadow-sm transition-all hover:shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 dark:text-green-400 mb-2">
                        <Unlock className="w-4 h-4" />
                        Unlocked Premium
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {tutorial.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                        {tutorial.description || 'No description available.'}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">{tutorial.category || 'General'}</span>
                      </div>
                    </div>
                    <div className="flex items-center sm:self-center">
                      <Link
                        to={`/tutorial/${tutorial.id}`}
                        className="btn btn-primary px-5 py-2 flex items-center gap-2"
                      >
                        Start Learning
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-3"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Learning</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2 max-w-2xl">
            Keep track of your saved tutorials, resume where you left off, and access your premium purchases.
          </p>
        </div>
        <Link
          to="/tutorials"
          className="btn btn-secondary w-full sm:w-auto"
        >
          Browse Tutorials
        </Link>
      </div>

      {error && (
        <div className="rounded-lg bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-200 p-4">
          {error}
        </div>
      )}

      {/* Tabs Menu */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex gap-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('in-progress')}
            className={`py-3 px-4 font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'in-progress'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white'
            }`}
          >
            In Progress ({loading ? '...' : inProgressTutorials.length})
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`py-3 px-4 font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'saved'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white'
            }`}
          >
            Saved ({loading ? '...' : savedTutorials.length})
          </button>
          <button
            onClick={() => setActiveTab('purchased')}
            className={`py-3 px-4 font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'purchased'
                ? 'border-primary-600 text-primary-600'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white'
            }`}
          >
            Purchased ({loading ? '...' : purchasedTutorials.length})
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <div className="card">
            {renderTabContent()}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="card p-6 bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Learning Center
            </h2>
            <p className="mt-2 text-sm text-white/85">
              Welcome to your personal dashboard! Organise and resume your lessons, or view the premium courses you've unlocked.
            </p>
          </div>

          <div className="card p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Study Advice</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              For any course you are pursuing, mark sections as completed so they are correctly logged in your Progress stats!
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <ChevronRight className="w-4 h-4" />
              All progress is synced with your account profile.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default MyLearning;
