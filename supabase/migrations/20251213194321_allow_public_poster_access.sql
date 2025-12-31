/*
  # Allow Public Access to View Posters

  1. Security Updates
    - Add policy to allow public/unauthenticated users to view posters
    - This enables the landing page gallery to display poster previews
    - Users still cannot upload or modify posters without authentication
*/

CREATE POLICY "Anyone can view posters"
  ON posters FOR SELECT
  TO public
  USING (true);