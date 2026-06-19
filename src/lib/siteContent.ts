// Site content and data for அம்மா உணவகம்

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  location: string;
}

export interface Specialty {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const siteContent = {
  meta: {
    title: 'அம்மா உணவகம் | பாரம்பரிய தமிழ் உணவகம்',
    description: 'வீட்டு உணவின் உண்மையான சுவையை அனுபவியுங்கள். பாரம்பரிய தமிழ் உணவுகள், அன்புடன் தயாரிக்கப்பட்டவை.',
    lang: 'ta',
  },

  header: {
    logo: 'அம்மா உணவகம்',
    nav: [
      { label: 'முகப்பு', href: '#hero' },
      { label: 'எங்களைப் பற்றி', href: '#about' },
      { label: 'மெனு', href: '#menu' },
      { label: 'சிறப்பு உணவுகள்', href: '#specialties' },
      { label: 'விமர்சனங்கள்', href: '#testimonials' },
      { label: 'தொடர்பு', href: '#contact' },
    ],
    ctaButton: 'இப்போது ஆர்டர் செய்யுங்கள்',
  },

  hero: {
    badge: 'தமிழ்நாட்டின் பாரம்பரிய சுவை',
    headline: {
      line1: 'அம்மா கையால்',
      line2: 'சமைத்த சுவை',
    },
    subtext: 'வீட்டு உணவின் உண்மையான சுவையை அனுபவியுங்கள். பாரம்பரிய தமிழ் உணவுகள், அன்புடன் தயாரிக்கப்பட்டவை.',
    ctaPrimary: 'இப்போது ஆர்டர் செய்யுங்கள்',
    ctaSecondary: 'மெனு பார்க்க →',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1600&q=80',
    imageAlt: 'பாரம்பரிய தமிழ் தாலி வாழை இலையில்',
  },

  about: {
    label: 'எங்களைப் பற்றி',
    heading: 'பாரம்பரியம் மிக்க தமிழ் உணவகம்',
    paragraphs: [
      'அம்மா உணவகம் தமிழ்நாட்டின் பாரம்பரிய சமையல் முறைகளை பின்பற்றி, வீட்டு உணவின் உண்மையான சுவையை உங்களுக்கு வழங்குகிறது. ஒவ்வொரு உணவும் அன்புடனும் கவனத்துடனும் தயாரிக்கப்படுகிறது.',
      'எங்கள் சமையல்காரர்கள் பல தலைமுறைகளாக கடத்தப்பட்ட ரெசிபிகளை பயன்படுத்தி, புதிய மற்றும் தரமான பொருட்களுடன் ஒவ்வொரு உணவையும் சிறப்பாக தயாரிக்கிறார்கள்.',
      'குடும்பத்துடன் சாப்பிட வருகை தரும் ஒவ்வொரு விருந்தாளியும் எங்கள் வீட்டின் ஒரு பகுதி என்பதை நாங்கள் நம்புகிறோம்.',
    ],
    stats: [
      { number: '15+', label: 'ஆண்டுகள்', sublabel: 'அனுபவம்' },
      { number: '50+', label: 'வகைகள்', sublabel: 'உணவு வகைகள்' },
      { number: '1000+', label: 'வாடிக்கையாளர்கள்', sublabel: 'திருப்தியான குடும்பங்கள்' },
    ],
  },

  menuHighlights: {
    label: 'எங்கள் சிறப்பு உணவுகள்',
    heading: 'பிரபலமான உணவுகள்',
    subtext: 'வாடிக்கையாளர்களின் விருப்பமான உணவுகள்',
    items: [
      {
        id: '1',
        name: 'மசாலா தோசை',
        description: 'மசாலா உருளைக்கிழங்கு நிரப்பியுடன் மிருதுவான தோசை, சட்னி மற்றும் சாம்பார் உடன் பரிமாறப்படுகிறது',
        price: 80,
        image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1600&q=80',
        category: 'tiffin',
      },
      {
        id: '2',
        name: 'சம்பார் சாதம்',
        description: 'நறுமணம் நிரம்பிய சம்பார் சாதம், காய்கறிகள் மற்றும் பாரம்பரிய மசாலாக்களுடன்',
        price: 120,
        image: 'https://images.unsplash.com/photo-1626266061368-46a8f578ddd6?auto=format&fit=crop&w=1600&q=80',
        category: 'rice',
      },
      {
        id: '3',
        name: 'சிக்கன் 65',
        description: 'மசாலாக்கள் நிரப்பிய பொரித்த சிக்கன், தமிழ்நாட்டு பாணியில் சமைக்கப்பட்டது',
        price: 180,
        image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=1600&q=80',
        category: 'non-veg',
      },
      {
        id: '4',
        name: 'இட்லி வடை',
        description: 'மென்மையான இட்லி மற்றும் மிருதுவான வடை, சட்னி மற்றும் சாம்பார் கூட',
        price: 70,
        image: 'https://images.unsplash.com/photo-1589301760014-509610c4f556?auto=format&fit=crop&w=1600&q=80',
        category: 'tiffin',
      },
      {
        id: '5',
        name: 'பனீர் பட்டர் மசாலா',
        description: 'மசாலா மற்றும் வெண்ணெய் சாஸில் பனீர் துண்டுகள், நான் அல்லது சப்பாத்தியுடன்',
        price: 160,
        image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=1600&q=80',
        category: 'curry',
      },
      {
        id: '6',
        name: 'பிரியாணி',
        description: 'நறுமணம் மிக்க பாஸ்மதி அரிசி, சுவையான சிக்கன் மற்றும் மசாலாக்களுடன்',
        price: 200,
        image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1600&q=80',
        category: 'rice',
      },
    ],
    orderButton: 'ஆர்டர் செய்யுங்கள்',
  },

  specialties: {
    heading: 'எங்கள் சிறப்பு தாலி & டிஃபின்',
    thali: {
      title: 'சிறப்பு தமிழ் தாலி',
      description: 'வாழை இலையில் பரிமாறப்படும் முழுமையான சைவ உணவு. பாரம்பரிய வழிமுறைகளில் தயாரிக்கப்பட்ட பல்வேறு உணவுகள்.',
      items: [
        'சம்பார் மற்றும் ரசம்',
        'மூன்று வகை காய்கறி கறி',
        'தயிர் மற்றும் மோர்',
        'பாயசம் (இனிப்பு)',
        'வெண்ணெய் மற்றும் ஊறுகாய்',
        'சப்பாத்தி & பூரி',
      ],
      price: 250,
      image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1600&q=80',
    },
    tiffin: {
      title: 'காலை டிஃபின் வகைகள்',
      description: 'பாரம்பரிய தென்னிந்திய காலை உணவு வகைகள், புதியதாக தயாரிக்கப்பட்டு சூடாக பரிமாறப்படுகிறது.',
      items: [
        'தோசை வகைகள் (சாதா, மசாலா, ரவை, பொடி)',
        'இட்லி மற்றும் பூரி',
        'பொங்கல் (வெண் & காரம்)',
        'உப்புமா & கேசரி',
        'வடை வகைகள்',
        'பரோட்டா & கோத்துப்பரோட்டா',
      ],
      price: 60,
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1600&q=80',
    },
    orderButton: 'இப்போது ஆர்டர் செய்யுங்கள்',
  },

  testimonials: {
    label: 'வாடிக்கையாளர் கருத்துகள்',
    heading: 'எங்கள் வாடிக்கையாளர்கள் என்ன சொல்கிறார்கள்',
    items: [
      {
        id: '1',
        name: 'ராஜேஷ் குமார்',
        text: 'உண்மையான வீட்டு உணவின் சுவை. அம்மா உணவகத்தின் தாலி என் வீட்டு உணவை நினைவூட்டுகிறது. சிறந்த உணவு மற்றும் சேவை!',
        location: 'சென்னை',
      },
      {
        id: '2',
        name: 'பிரியா சங்கர்',
        text: 'காலை டிஃபின் மிகவும் சுவையாக இருக்கிறது. இட்லி மென்மையாகவும் சட்னி சரியான சுவையுடன் இருக்கிறது. குடும்பத்துடன் வர சிறந்த இடம்.',
        location: 'கோயம்புத்தூர்',
      },
      {
        id: '3',
        name: 'விஜய் அண்ணாமலை',
        text: 'பாரம்பரிய தமிழ் உணவுகளை இவ்வளவு அழகாக செய்யும் ஒரே இடம். பிரியாணி மற்றும் சிக்கன் 65 அற்புதமாக இருக்கிறது!',
        location: 'மதுரை',
      },
    ],
  },

  contact: {
    label: 'எங்களை தொடர்பு கொள்ளுங்கள்',
    heading: 'எங்களை சந்திக்க வாங்க',
    subtext: 'உங்கள் கேள்விகள், கருத்துகள் அல்லது முன்பதிவுகளுக்கு எங்களை தொடர்பு கொள்ளுங்கள்.',
    
    info: {
      address: {
        label: 'முகவரி',
        value: '123, அண்ணா சாலை\nதி நகர், சென்னை - 600017\nதமிழ்நாடு, இந்தியா',
      },
      phone: {
        label: 'தொலைபேசி',
        value: '+91 44 1234 5678',
      },
      email: {
        label: 'மின்னஞ்சல்',
        value: 'info@ammaunavagam.com',
      },
      hours: {
        label: 'நேரம்',
        value: 'காலை 7:00 - இரவு 10:00\nதினமும் திறந்திருக்கும்',
      },
    },

    form: {
      heading: 'செய்தி அனுப்புங்கள்',
      fields: {
        name: {
          label: 'பெயர்',
          placeholder: 'உங்கள் பெயரை உள்ளிடவும்',
        },
        email: {
          label: 'மின்னஞ்சல்',
          placeholder: 'உங்கள் மின்னஞ்சல் முகவரி',
        },
        phone: {
          label: 'தொலைபேசி',
          placeholder: 'உங்கள் தொலைபேசி எண்',
        },
        message: {
          label: 'செய்தி',
          placeholder: 'உங்கள் செய்தியை இங்கே எழுதவும்...',
        },
      },
      submitButton: 'செய்தி அனுப்பு',
    },

    mapPlaceholder: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1600&q=80',
  },

  footer: {
    logo: 'அம்மா உணவகம்',
    tagline: 'பாரம்பரிய தமிழ் உணவின் உண்மையான சுவை',
    
    sections: [
      {
        title: 'விரைவு இணைப்புகள்',
        links: [
          { label: 'முகப்பு', href: '#hero' },
          { label: 'எங்களைப் பற்றி', href: '#about' },
          { label: 'மெனு', href: '#menu' },
          { label: 'தொடர்பு', href: '#contact' },
        ],
      },
      {
        title: 'தொடர்பு',
        links: [
          { label: '+91 44 1234 5678', href: 'tel:+914412345678' },
          { label: 'info@ammaunavagam.com', href: 'mailto:info@ammaunavagam.com' },
          { label: 'அண்ணா சாலை, சென்னை', href: '#contact' },
        ],
      },
      {
        title: 'நேரம்',
        links: [
          { label: 'திங்கள் - ஞாயிறு', href: '#' },
          { label: 'காலை 7:00 - இரவு 10:00', href: '#' },
        ],
      },
    ],

    social: [
      { name: 'Facebook', icon: 'facebook', url: '#' },
      { name: 'Instagram', icon: 'instagram', url: '#' },
      { name: 'Twitter', icon: 'twitter', url: '#' },
    ],

    copyright: '© 2024 அம்மா உணவகம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },
};

export default siteContent;
