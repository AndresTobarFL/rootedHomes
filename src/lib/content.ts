import type {
  NavigationItem,
  PageMetadata,
  PartnershipOpportunity,
  PartnershipOption,
  HeroContent,
  SectionContent,
  HowItWorksCard,
  Scripture,
  Logo
} from './types';

// Site-wide content
export const siteContent = {
  // Global navigation
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Get Involved', href: '/get-involved' },
    { label: 'Contact', href: '/contact' },
  ] as NavigationItem[],

  // Site branding
  branding: {
    siteName: "Rooted Homes",
    tagline: "Rooted in Christ. Restoring Families. Raising Hope.",
    logo: {
      src: "/logo.png",
      alt: "Rooted Homes Logo",
      width: 40,
      height: 40
    } as Logo
  },

  // Footer content
  footer: {
    scripture: {
      text: "Religion that God our Father accepts as pure and faultless is this: to look after orphans and widows in their distress and to keep oneself from being polluted by the world.",
      reference: "James 1:27 (NIV)"
    } as Scripture,
    copyright: "Rooted Homes. All rights reserved."
  },

  // Page metadata
  metadata: {
    home: {
      title: "Rooted Homes - Rooted in Christ. Restoring Families. Raising Hope.",
      description: "Supporting Christ-centered foster families through a network of churches and donors. Learn how your church can help rewrite stories and restore families.",
      keywords: ["foster care", "Christ-centered", "church partnership", "family restoration", "nonprofit"]
    },
    about: {
      title: "About Us - Rooted Homes",
      description: "Learn about Rooted Homes mission, vision, and core values. We create Christ-centered foster families and transform lives through community support.",
      keywords: ["foster care", "Christ-centered", "mission", "vision", "core values", "children", "families"]
    },
    getInvolved: {
      title: "Get Involved - Rooted Homes",
      description: "Partner with Rooted Homes through church partnerships, individual giving, and volunteer opportunities. Help transform the foster care system.",
      keywords: ["church partnership", "donate", "volunteer", "foster care support", "get involved"]
    },
    contact: {
      title: "Contact Us - Rooted Homes",
      description: "Get in touch with Rooted Homes to learn about partnership opportunities, ask questions, or explore how you can help support foster families.",
      keywords: ["contact", "partnership", "questions", "support", "foster care"]
    }
  } as Record<string, PageMetadata>
};

// Home page content
export const homeContent = {
  hero: {
    headline: "Rooted in Christ. Restoring Families. Raising Hope.",
    subtext: "We believe every child deserves a loving, Christ-centered home. Through our network of supported foster families and church partnerships, we're working to transform the foster care system one family at a time.",
    primaryCTA: {
      text: "Learn About Our Mission",
      href: "/about"
    },
    secondaryCTA: {
      text: "Partner With Us",
      href: "/get-involved"
    }
  } as HeroContent,
  
  whyWeExist: {
    title: "Why We Exist",
    content: "The foster care system is broken, but it doesn't have to stay that way. We exist to create a network of Christ-centered foster families who are equipped, supported, and empowered to provide loving homes for children in need. Our model combines the stability of traditional foster care with the intentional community and spiritual foundation that every child deserves.",
    cta: {
      text: "Read Our Full Story",
      href: "/about"
    }
  } as SectionContent,
  
  howItWorks: {
    title: "How It Works",
    cards: [
      {
        title: "Christ-Centered Foster Homes",
        description: "We recruit and support families who are committed to providing loving, stable homes grounded in Christian faith and values."
      },
      {
        title: "Supported Houseparents",
        description: "Our houseparents receive ongoing training, mentorship, and practical support to ensure they're equipped for the challenges and joys of foster care."
      },
      {
        title: "Church Partners",
        description: "Local churches provide community, resources, and spiritual support, creating a network of care around each foster family."
      }
    ] as HowItWorksCard[]
  },
  
  invitation: {
    title: "Your Church Can Help Rewrite Stories",
    content: "Every child's story matters. When churches partner with us, they become part of a movement that's transforming lives and building hope. Whether through financial support, volunteer opportunities, or prayer partnerships, your church can make a lasting difference in the lives of children and families.",
    cta: {
      text: "Explore Partnership Opportunities",
      href: "/get-involved"
    }
  } as SectionContent
};

// About page content
export const aboutContent = {
  mission: "Rooted Homes exists to create a network of Christ-centered foster families who provide loving, stable homes for children in need. We equip and support houseparents through intentional community, ongoing training, and church partnerships, ensuring every child experiences the transformative power of a family rooted in faith.",
  
  vision: "We envision a future where every child in foster care has access to a loving, Christ-centered home. Through our network of supported families and church partnerships, we're building a sustainable model that transforms the foster care system—one family, one church, one child at a time.",
  
  coreValues: [
    {
      title: "Christ-Centered",
      description: "Everything we do is rooted in our faith in Jesus Christ. We believe that lasting transformation comes through the gospel, and we're committed to creating homes where children experience God's love in tangible ways.",
      scripture: {
        text: "Unless the Lord builds the house, the builders labor in vain.",
        reference: "Psalm 127:1"
      }
    },
    {
      title: "Family-Focused",
      description: "We believe every child deserves the stability, love, and belonging that comes from being part of a family. Our model prioritizes long-term relationships and creates environments where children can heal, grow, and thrive.",
      scripture: {
        text: "God sets the lonely in families.",
        reference: "Psalm 68:6"
      }
    },
    {
      title: "Community-Supported",
      description: "Foster care is not meant to be done alone. We surround our families with a network of support through church partnerships, mentorship, and practical resources, ensuring no one carries the burden in isolation.",
      scripture: {
        text: "Two are better than one, because they have a good return for their labor.",
        reference: "Ecclesiastes 4:9"
      }
    },
    {
      title: "Excellence in Care",
      description: "Children in foster care deserve the very best. We're committed to providing exceptional training, ongoing support, and high standards of care that honor the dignity and worth of every child.",
      scripture: {
        text: "Whatever you do, work at it with all your heart, as working for the Lord.",
        reference: "Colossians 3:23"
      }
    },
    {
      title: "Sustainable Impact",
      description: "We're building a model that can grow and multiply. By partnering with churches and creating replicable systems, we're working toward long-term, sustainable change in the foster care system.",
      scripture: {
        text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
        reference: "Galatians 6:9"
      }
    },
    {
      title: "Faithful Stewardship",
      description: "We honor God by stewarding our resources wisely and operating with integrity, transparency, and accountability in all we do.",
      scripture: {
        text: "Now it is required that those who have been given a trust must prove faithful.",
        reference: "1 Corinthians 4:2"
      }
    }
  ],
  
  whyWeExist: {
    title: "Why We Exist",
    narrative: "The foster care system in America is facing a crisis. There are over 400,000 children in foster care, and the need for loving, stable homes far exceeds the available resources. Too many children experience multiple placements, lack consistent support, and age out of the system without the family connections they desperately need.\n\nBut we believe there's a better way.\n\nRooted Homes was born from a simple conviction: the local church is uniquely positioned to transform the foster care system. When churches rally around foster families, providing spiritual support, practical resources, and genuine community, something powerful happens. Families are equipped to provide the kind of stable, loving care that changes lives.\n\nOur model combines the best of traditional foster care with the intentional community and spiritual foundation that every child deserves. We recruit committed Christian families, provide them with comprehensive training and ongoing support, and connect them with local church partners who walk alongside them in the journey.\n\nWe exist because every child's story matters. We exist because we believe the gospel compels us to care for the vulnerable. We exist because we've seen firsthand the transformation that happens when a child experiences the love of Christ through a stable, supportive family.\n\nThis is more than foster care—it's about building families, restoring hope, and demonstrating the heart of God for the fatherless."
  }
};

// Get Involved page content
export const getInvolvedContent = {
  hero: {
    title: "Partner With Us",
    subtitle: "Join us in transforming the foster care system and building hope for children in need."
  },
  
  churchPartnership: {
    title: "Church Partnership Opportunities",
    intro: "Your church can play a vital role in supporting foster families and transforming lives. Here are specific ways your congregation can get involved:",
    opportunities: [
      {
        title: "Prayer Partnership",
        description: "Commit to regularly praying for our foster families, children in care, and the broader foster care system.",
        action: "Prayer is the foundation of everything we do."
      },
      {
        title: "Financial Support",
        description: "Partner with us financially to help cover operational costs, family support services, and training programs.",
        action: "Your investment directly impacts children's lives."
      },
      {
        title: "Volunteer Support",
        description: "Provide practical support through meal trains, childcare, home repairs, or other tangible ways to serve.",
        action: "Connect foster families with your community."
      },
      {
        title: "Host a Foster Family",
        description: "Consider sponsoring a foster family by providing ongoing encouragement, resources, and community connection.",
        action: "Build lasting relationships through your church."
      },
      {
        title: "Awareness & Advocacy",
        description: "Help spread the word about foster care needs in your community and advocate for children in the system.",
        action: "Be a voice for the vulnerable in your community."
      }
    ] as PartnershipOpportunity[]
  },
  
  donorPartnership: {
    title: "Individual Giving",
    intro: "Your financial partnership makes it possible for us to equip and support foster families who are opening their homes to children in need.",
    opportunities: [
      {
        title: "Monthly Partnership",
        description: "Become a monthly partner and provide consistent, sustainable support that allows us to plan and grow our impact.",
        action: "Start with any amount that works for your budget."
      },
      {
        title: "One-Time Gift",
        description: "Make a one-time contribution to support our mission and help us meet immediate needs as they arise.",
        action: "Every gift makes a meaningful difference."
      },
      {
        title: "Legacy Giving",
        description: "Consider including Rooted Homes in your estate planning to create lasting impact for generations to come.",
        action: "Leave a legacy of hope for future children."
      }
    ] as PartnershipOpportunity[],
    note: "Online giving functionality is coming soon. In the meantime, please contact us directly to discuss partnership opportunities."
  },
  
  cta: {
    title: "Ready to Get Started?",
    content: "We'd love to hear from you and explore how we can partner together to transform lives.",
    button: {
      text: "Contact Us Today",
      href: "/contact"
    }
  }
};


// Contact page content
export const contactContent = {
  hero: {
    title: "Contact Us",
    subtitle: "We'd love to hear from you and explore how we can partner together."
  },
  
  contactInfo: {
    title: "Get In Touch",
    intro: "Whether you're a church leader interested in partnership, a potential donor, or someone who shares our heart for foster care, we invite you to start a conversation with us.",
    email: "info@rootedhomes.org",
    note: "We typically respond to emails within 24-48 hours and look forward to connecting with you."
  },
  
  form: {
    title: "Send Us a Message",
    subtitle: "Fill out the form below and we'll get back to you soon.",
    fields: {
      name: "Full Name",
      email: "Email Address", 
      partnershipInterest: "Partnership Interest",
      message: "Message"
    },
    partnershipOptions: [
      { value: "church", label: "Church Partnership" },
      { value: "donor", label: "Individual Giving" },
      { value: "volunteer", label: "Volunteer Opportunities" },
      { value: "other", label: "Other" }
    ] as PartnershipOption[],
    submitNote: "Form submission functionality is coming soon. In the meantime, please reach out to us directly at info@rootedhomes.org and we'll be happy to connect with you."
  }
};
