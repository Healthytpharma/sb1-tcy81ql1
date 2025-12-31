import { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import { AuthForm } from './components/AuthForm';
import { PublicGallery } from './components/PublicGallery';
import { UploadPoster } from './components/UploadPoster';
import { PosterGallery } from './components/PosterGallery';
import { PosterModal } from './components/PosterModal';
import { UserProfile } from './components/UserProfile';
import { UserProfileForm } from './components/UserProfileForm';
import { Upload, LayoutGrid, LogOut, User } from 'lucide-react';

interface Poster {
  id: string;
  image_url: string;
  title: string;
  presenting_author: string;
  co_authors: string;
  institution: string;
  conference: string;
  year: number;
  created_at: string;
}

function App() {
  const { user, loading, signOut } = useAuth();
  const [activeView, setActiveView] = useState<'gallery' | 'upload' | 'profile' | 'profile-edit'>('gallery');
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [showAuthForm, setShowAuthForm] = useState(false);

  const handleUploadSuccess = () => {
    setRefreshTrigger((prev) => prev + 1);
    setActiveView('gallery');
  };

  const handleProfileSave = () => {
    setActiveView('profile');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    if (showAuthForm) {
      return <AuthForm onBack={() => setShowAuthForm(false)} />;
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Research Poster Hub</h1>
            <div className="flex gap-2">
              <button
                onClick={() => setShowAuthForm(true)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => setShowAuthForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                Sign Up
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Research Poster Hub</h2>
            <p className="text-gray-600 text-lg">
              Explore and share research posters from around the world. Sign in to unlock full access.
            </p>
          </div>

          <PublicGallery onSignUpClick={() => setShowAuthForm(true)} />
        </main>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <header className="bg-white shadow-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Research Poster Hub</h1>

            <div className="flex items-center gap-4">
              <nav className="flex gap-2">
                <button
                  onClick={() => setActiveView('gallery')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeView === 'gallery'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <LayoutGrid size={20} />
                  Gallery
                </button>
                <button
                  onClick={() => setActiveView('upload')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeView === 'upload'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Upload size={20} />
                  Upload
                </button>
                <button
                  onClick={() => setActiveView('profile')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeView === 'profile' || activeView === 'profile-edit'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <User size={20} />
                  Profile
                </button>
              </nav>

              <button
                onClick={signOut}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-medium transition-colors"
              >
                <LogOut size={20} />
                Sign Out
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8">
          {activeView === 'gallery' && (
            <div>
              <div className="mb-6">
                <h2 className="text-4xl font-bold text-gray-900">Poster Gallery</h2>
                <p className="text-gray-600 mt-1">Browse research posters from all users</p>
              </div>
              <PosterGallery
                onPosterClick={setSelectedPoster}
                refreshTrigger={refreshTrigger}
              />
            </div>
          )}

          {activeView === 'upload' && (
            <div className="max-w-2xl mx-auto">
              <UploadPoster onSuccess={handleUploadSuccess} />
            </div>
          )}

          {activeView === 'profile' && user && (
            <UserProfile
              userId={user.id}
              isOwnProfile={true}
              onEdit={() => setActiveView('profile-edit')}
              onBack={() => setActiveView('gallery')}
            />
          )}

          {activeView === 'profile-edit' && user && (
            <UserProfileForm
              onSave={handleProfileSave}
              onCancel={() => setActiveView('profile')}
            />
          )}
        </main>
      </div>

      <PosterModal poster={selectedPoster} onClose={() => setSelectedPoster(null)} />
    </>
  );
}

export default App;
