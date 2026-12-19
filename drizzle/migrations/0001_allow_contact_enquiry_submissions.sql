GRANT INSERT ON TABLE public.contact_submissions TO anon, authenticated;
CREATE POLICY "Visitors can submit contact enquiries"
ON public.contact_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(trim(name)) BETWEEN 2 AND 100
  AND char_length(trim(email)) BETWEEN 3 AND 254
  AND char_length(trim(subject)) BETWEEN 2 AND 150
  AND char_length(trim(message)) BETWEEN 10 AND 5000
);