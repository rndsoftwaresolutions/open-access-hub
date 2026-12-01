CREATE TABLE public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('interest','contact','career')),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 200),
  email text NOT NULL DEFAULT '' CHECK (char_length(email) <= 255),
  phone text NOT NULL DEFAULT '' CHECK (char_length(phone) <= 40),
  subject text NOT NULL DEFAULT '' CHECK (char_length(subject) <= 200),
  message text NOT NULL DEFAULT '' CHECK (char_length(message) <= 5000),
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.inquiries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.inquiries TO authenticated;
GRANT ALL ON public.inquiries TO service_role;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can send responses" ON public.inquiries FOR INSERT TO anon, authenticated WITH CHECK (status = 'new');
CREATE POLICY "Admins can view responses" ON public.inquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update responses" ON public.inquiries FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete responses" ON public.inquiries FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE INDEX inquiries_created_idx ON public.inquiries (created_at DESC);

CREATE TABLE public.job_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  department text NOT NULL DEFAULT '',
  location text NOT NULL DEFAULT '',
  employment_type text NOT NULL DEFAULT 'Full-time',
  experience text NOT NULL DEFAULT '',
  summary text NOT NULL DEFAULT '',
  responsibilities jsonb NOT NULL DEFAULT '[]'::jsonb,
  requirements jsonb NOT NULL DEFAULT '[]'::jsonb,
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.job_posts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.job_posts TO authenticated;
GRANT ALL ON public.job_posts TO service_role;
ALTER TABLE public.job_posts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read published jobs and admins all" ON public.job_posts FOR SELECT TO anon, authenticated USING (published OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can insert jobs" ON public.job_posts FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update jobs" ON public.job_posts FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete jobs" ON public.job_posts FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.job_posts (title, department, location, employment_type, experience, summary, responsibilities, requirements, sort_order) VALUES
('Full Stack Developer','Development & Tech','Jaipur / Bengaluru','Full-time','1–3 years','Build websites, SaaS products and integrations for clients across India.','["Build responsive web apps with React and Node.js","Design APIs and integrate third-party services","Ship features with care for speed and quality"]','["Strong JavaScript / TypeScript","Experience with React and a backend framework","Comfort working with databases"]',0),
('UI/UX Designer','Brand & Creative','Jaipur','Full-time','1–3 years','Shape interfaces and prototypes for websites, apps and SaaS products.','["Create wireframes, prototypes and polished UI","Run quick user research and usability checks","Work with developers to ship pixel-perfect screens"]','["Portfolio of web or app work","Figma expertise","Eye for typography and layout"]',1),
('Social Media Marketing Executive','Digital Marketing & Growth','Jaipur','Full-time','0–2 years','Plan and run social campaigns that grow our clients'' brands.','["Plan monthly content calendars","Run and report on Meta and Google ad campaigns","Track trends and community engagement"]','["Understanding of Instagram, LinkedIn and YouTube","Basic ads knowledge","Clear written communication"]',2),
('Video Editor & Motion Designer','Brand & Creative','Jaipur','Full-time','1+ years','Edit reels, brand films and motion graphics for our clients.','["Edit short- and long-form video","Create motion graphics and animated titles","Deliver on tight timelines"]','["Premiere Pro / After Effects","Showreel of recent work","Sense of rhythm and storytelling"]',3);