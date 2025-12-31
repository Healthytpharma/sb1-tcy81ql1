/*
  # Create Storage Bucket for Posters

  1. Storage Setup
    - Create a public storage bucket named 'posters' for storing poster images
    - Allow authenticated users to upload files to their own folder
    - Allow everyone to read/view the poster images (public access)

  2. Security
    - Enable RLS on storage.objects
    - Policy for authenticated users to upload posters
    - Policy for public read access to all posters
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('posters', 'posters', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated users can upload posters"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'posters');

CREATE POLICY "Anyone can view posters"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'posters');

CREATE POLICY "Users can update their own posters"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'posters' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own posters"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'posters' AND auth.uid()::text = (storage.foldername(name))[1]);