/*
  # Create Research Posters Table

  1. New Tables
    - `posters`
      - `id` (uuid, primary key) - Unique identifier for each poster
      - `user_id` (uuid, foreign key) - Links to auth.users, the user who uploaded the poster
      - `image_url` (text) - URL to the stored poster image
      - `title` (text) - Title of the research poster
      - `presenting_author` (text) - Name of the presenting author
      - `co_authors` (text) - Names of co-authors
      - `institution` (text) - Institution/University name
      - `conference` (text) - Conference where poster was presented
      - `year` (integer) - Year of presentation
      - `created_at` (timestamptz) - Timestamp when poster was uploaded

  2. Security
    - Enable RLS on `posters` table
    - Add policy for authenticated users to view all posters (for gallery)
    - Add policy for authenticated users to insert their own posters
    - Add policy for users to update their own posters
    - Add policy for users to delete their own posters
*/

CREATE TABLE IF NOT EXISTS posters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  image_url text NOT NULL,
  title text DEFAULT '',
  presenting_author text NOT NULL,
  co_authors text DEFAULT '',
  institution text NOT NULL,
  conference text NOT NULL,
  year integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE posters ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can view all posters"
  ON posters FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own posters"
  ON posters FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own posters"
  ON posters FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own posters"
  ON posters FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);