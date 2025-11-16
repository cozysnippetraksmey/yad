// src/app/shared/data/news.data.ts
export interface News {
  title: string;
  date: string;
  img: string;
  excerpt: string;
  category: string;  // ← MUST BE HERE
}

export const NEWS: News[] = [
  {
    title: 'Clean Water Initiative Reaches 10,000 Families',
    date: 'Mar 15, 2024',
    img: 'https://images.unsplash.com/photo-1548013142-9550ea2e5c6c?w=600&h=400&fit=crop',
    excerpt: 'Our latest water access project has successfully provided clean drinking water to over 10,000 families in remote communities across East Africa.',
    category: 'Impact'
  },
  {
    title: 'New Education Program Launches in Rural Communities',
    date: 'Mar 10, 2024',
    img: 'https://images.unsplash.com/photo-1498243691581-b145c3f49308?w=600&h=400&fit=crop',
    excerpt: 'We\'re excited to announce the expansion of our education initiative to 50 new rural schools, providing digital learning tools and teacher training.',
    category: 'Programs'
  },
  {
    title: 'Volunteer Appreciation Event Celebrates Impact',
    date: 'Mar 5, 2024',
    img: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600&h=400&fit=crop',
    excerpt: 'Join us as we honor the incredible dedication of our 500+ volunteers who have contributed over 10,000 hours of service this year.',
    category: 'Events'
  },
  {
    title: 'Women Empowerment Program Graduates 200 Entrepreneurs',
    date: 'Feb 28, 2024',
    img: 'https://images.unsplash.com/photo-1687875495964-d68cd4f423b7?w=600&h=400&fit=crop',
    excerpt: 'Our women empowerment initiative celebrates 200 graduates who have started their own businesses through our microfinance and training programs.',
    category: 'Impact'
  },
  {
    title: 'Mobile Health Clinic Serves 5,000 Patients',
    date: 'Feb 20, 2024',
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&h=400&fit=crop',
    excerpt: 'Our mobile healthcare units have provided essential medical services to 5,000 patients in underserved regions this quarter.',
    category: 'Programs'
  },
  {
    title: 'Annual Fundraising Gala Raises $500,000',
    date: 'Feb 15, 2024',
    img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop',
    excerpt: 'Thank you to all our supporters! Our annual gala successfully raised $500,000 to fund education and healthcare initiatives.',
    category: 'Events'
  },
  {
    title: 'Sustainable Farming Training Benefits 1,000 Farmers',
    date: 'Feb 10, 2024',
    img: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=600&h=400&fit=crop',
    excerpt: 'Our agricultural program has trained 1,000 farmers in climate-resilient techniques, increasing crop yields by 40% in participating communities.',
    category: 'Impact'
  },
  {
    title: 'Youth Coding Bootcamp Expands to 3 New Cities',
    date: 'Feb 5, 2024',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop',
    excerpt: 'Due to overwhelming success, our youth coding program is expanding to three new cities, offering tech skills to 500 more young people.',
    category: 'Programs'
  },
  {
    title: 'Community Clean-up Day Engages 300 Volunteers',
    date: 'Jan 30, 2024',
    img: 'https://images.unsplash.com/photo-1549923746-7c0f3fa69c44?w=600&h=400&fit=crop',
    excerpt: 'Over 300 community members joined our environmental clean-up day, collecting 2 tons of waste and planting 500 trees in urban areas.',
    category: 'Events'
  },
  {
    title: 'Digital Literacy Program Reaches 2,000 Seniors',
    date: 'Jan 25, 2024',
    img: 'https://images.unsplash.com/photo-1584697964358-3e14ca57658b?w=600&h=400&fit=crop',
    excerpt: 'Our digital inclusion initiative has helped 2,000 senior citizens gain essential computer and internet skills for modern communication.',
    category: 'Impact'
  },
  {
    title: 'Emergency Relief for Flood-Affected Families',
    date: 'Jan 20, 2024',
    img: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&h=400&fit=crop',
    excerpt: 'We\'ve provided emergency shelter, food, and medical supplies to 800 families affected by recent flooding in coastal regions.',
    category: 'Programs'
  },
  {
    title: 'Corporate Partnership Summit 2024',
    date: 'Jan 15, 2024',
    img: 'https://images.unsplash.com/photo-1551836026-d5c8c2a6d7c7?w=600&h=400&fit=crop',
    excerpt: 'Join us for our annual partnership summit where we\'ll discuss collaborative opportunities with 50+ corporate partners and NGOs.',
    category: 'Events'
  }
];
