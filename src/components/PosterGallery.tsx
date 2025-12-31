import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Calendar, Building2, Users, Grid3x3, List, X, Search } from 'lucide-react';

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

interface PosterGalleryProps {
  onPosterClick: (poster: Poster) => void;
  refreshTrigger: number;
}

interface Filters {
  author: string;
  institution: string;
  year: string;
  conference: string;
}

export function PosterGallery({ onPosterClick, refreshTrigger }: PosterGalleryProps) {
  const [posters, setPosters] = useState<Poster[]>([]);
  const [filteredPosters, setFilteredPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Filters>({
    author: '',
    institution: '',
    year: '',
    conference: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchPosters();
  }, [refreshTrigger]);

  useEffect(() => {
    applyFilters();
  }, [posters, filters, searchQuery]);

  const fetchPosters = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('posters')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosters(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load posters');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = posters;

    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filters.author) {
      filtered = filtered.filter((p) =>
        p.presenting_author.toLowerCase().includes(filters.author.toLowerCase())
      );
    }

    if (filters.institution) {
      filtered = filtered.filter((p) =>
        p.institution.toLowerCase().includes(filters.institution.toLowerCase())
      );
    }

    if (filters.year) {
      filtered = filtered.filter((p) => p.year.toString() === filters.year);
    }

    if (filters.conference) {
      filtered = filtered.filter((p) =>
        p.conference.toLowerCase().includes(filters.conference.toLowerCase())
      );
    }

    setFilteredPosters(filtered);
  };

  const hasActiveFilters = Object.values(filters).some((f) => f !== '');

  const clearFilters = () => {
    setSearchQuery('');
    setFilters({
      author: '',
      institution: '',
      year: '',
      conference: '',
    });
  };

  const hasActiveSearch = searchQuery !== '' || hasActiveFilters;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-600">Loading posters...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search posters by title..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title="Grid view"
          >
            <Grid4x4 size={20} />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-colors ${
              viewMode === 'list'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title="List view"
          >
            <List size={20} />
          </button>
        </div>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors"
        >
          {showFilters ? 'Hide Filters' : 'Show Filters'}
          {hasActiveSearch && (
            <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-blue-600 rounded-full">
              {(searchQuery ? 1 : 0) + Object.values(filters).filter((f) => f !== '').length}
            </span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="bg-white rounded-xl shadow-md p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Presenting Author
              </label>
              <input
                type="text"
                placeholder="Search by author..."
                value={filters.author}
                onChange={(e) => setFilters({ ...filters, author: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Institution
              </label>
              <input
                type="text"
                placeholder="Search by institution..."
                value={filters.institution}
                onChange={(e) => setFilters({ ...filters, institution: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year
              </label>
              <input
                type="number"
                placeholder="e.g., 2024"
                value={filters.year}
                onChange={(e) => setFilters({ ...filters, year: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Conference
              </label>
              <input
                type="text"
                placeholder="Search by conference..."
                value={filters.conference}
                onChange={(e) => setFilters({ ...filters, conference: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
            >
              <X size={16} />
              Clear Filters
            </button>
          )}
        </div>
      )}

      {posters.length === 0 ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="text-center">
            <p className="text-gray-600 text-lg mb-2">No posters yet</p>
            <p className="text-gray-500 text-sm">Be the first to upload a research poster!</p>
          </div>
        </div>
      ) : filteredPosters.length === 0 ? (
        <div className="flex items-center justify-center min-h-[300px]">
          <div className="text-center">
            <p className="text-gray-600 mb-2">No posters match your filters</p>
            <button
              onClick={clearFilters}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              Clear filters
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-600">
            Showing {filteredPosters.length} of {posters.length} posters
          </p>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filteredPosters.map((poster) => (
                <div
                  key={poster.id}
                  onClick={() => onPosterClick(poster)}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                >
                  <div className="aspect-[3/4] relative overflow-hidden bg-gray-100">
                    <img
                      src={poster.image_url}
                      alt={poster.title || 'Research Poster'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>

                  <div className="p-4">
                    {poster.title && (
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                        {poster.title}
                      </h3>
                    )}

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-gray-400 flex-shrink-0" />
                        <span className="line-clamp-1">{poster.presenting_author}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-gray-400 flex-shrink-0" />
                        <span className="line-clamp-1">{poster.institution}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-gray-400 flex-shrink-0" />
                        <span>{poster.conference}, {poster.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPosters.map((poster) => (
                <div
                  key={poster.id}
                  onClick={() => onPosterClick(poster)}
                  className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow cursor-pointer flex gap-4 group"
                >
                  <div className="w-16 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={poster.image_url}
                      alt={poster.title || 'Research Poster'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    {poster.title && (
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                        {poster.title}
                      </h3>
                    )}

                    <div className="space-y-1.5 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Users size={16} className="text-gray-400 flex-shrink-0" />
                        <span className="line-clamp-1">{poster.presenting_author}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Building2 size={16} className="text-gray-400 flex-shrink-0" />
                        <span className="line-clamp-1">{poster.institution}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-gray-400 flex-shrink-0" />
                        <span>{poster.conference}, {poster.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
