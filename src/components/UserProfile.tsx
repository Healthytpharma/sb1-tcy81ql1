import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Mail, Linkedin, BookOpen, Building2, GraduationCap, Briefcase, Edit2, ArrowLeft } from 'lucide-react';

interface Profile {
  id: string;
  user_id: string;
  full_name: string;
  bio: string;
  institution: string;
  field_of_research: string;
  educational_details: string;
  linkedin_url: string;
  google_scholar_url: string;
  profile_picture_url: string | null;
}

interface UserProfileProps {
  userId: string;
  isOwnProfile?: boolean;
  onEdit?: () => void;
  onBack?: () => void;
}

export function UserProfile({ userId, isOwnProfile = false, onEdit, onBack }: UserProfileProps) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, [userId]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) throw error;
      setProfile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-600">Loading profile...</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-md p-8">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
            >
              <ArrowLeft size={20} />
              Back
            </button>
          )}
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">No profile information yet</p>
            {isOwnProfile && onEdit && (
              <button
                onClick={onEdit}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                Create Profile
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
        >
          <ArrowLeft size={20} />
          Back
        </button>
      )}

      <div className="bg-white rounded-xl shadow-md p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            {profile.profile_picture_url && (
              <img
                src={profile.profile_picture_url}
                alt={profile.full_name}
                className="w-24 h-24 rounded-full object-cover mb-4"
              />
            )}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.full_name || 'Unnamed User'}</h1>
            {profile.bio && <p className="text-gray-600 text-lg">{profile.bio}</p>}
          </div>
          {isOwnProfile && onEdit && (
            <button
              onClick={onEdit}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              <Edit2 size={20} />
              Edit
            </button>
          )}
        </div>

        {error && <div className="text-red-600 mb-4">{error}</div>}

        <div className="space-y-6 border-t pt-6">
          {profile.institution && (
            <div className="flex items-start gap-4">
              <Building2 className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Institution</h3>
                <p className="text-gray-600">{profile.institution}</p>
              </div>
            </div>
          )}

          {profile.field_of_research && (
            <div className="flex items-start gap-4">
              <Briefcase className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Field of Research</h3>
                <p className="text-gray-600">{profile.field_of_research}</p>
              </div>
            </div>
          )}

          {profile.educational_details && (
            <div className="flex items-start gap-4">
              <GraduationCap className="text-blue-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Education</h3>
                <p className="text-gray-600">{profile.educational_details}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-4 pt-4 border-t">
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            )}

            {profile.google_scholar_url && (
              <a
                href={profile.google_scholar_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                <BookOpen size={20} />
                Google Scholar
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
