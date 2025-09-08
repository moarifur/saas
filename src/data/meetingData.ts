import { AgendaItem } from "@/types/todo";

export const meetingData: AgendaItem[] = [
  {
    id: "agenda-1",
    title: "Company Foundation & Identity",
    timeEstimate: "45 minutes",
    sections: [
      {
        id: "section-1-1",
        title: "Company Essentials Checklist",
        items: [
          { id: "item-1-1-1", text: "Company Name - Brainstorm 5-10 options, vote on final choice", completed: false },
          { id: "item-1-1-2", text: "Logo Design - Discuss style preferences, color scheme, assign designer", completed: false },
          { id: "item-1-1-3", text: "Domain Name - Check availability for chosen company name", completed: false },
          { id: "item-1-1-4", text: "Professional Email Setup - Structure (info@, support@, team@)", completed: false },
          { id: "item-1-1-5", text: "Legal Structure - Decide on business entity type", completed: false },
          { id: "item-1-1-6", text: "Business Registration - Timeline and requirements", completed: false },
        ]
      },
      {
        id: "section-1-2",
        title: "Company Identity Framework",
        items: [
          { id: "item-1-2-1", text: "Mission Statement - What we do and why we exist", completed: false },
          { id: "item-1-2-2", text: "Vision Statement - Where we want to be in 5 years", completed: false },
          { id: "item-1-2-3", text: "Core Values - 3-5 fundamental principles", completed: false },
          { id: "item-1-2-4", text: "Company Motto/Tagline - Memorable brand phrase", completed: false },
          { id: "item-1-2-5", text: "Unique Value Proposition - What makes us different", completed: false },
        ]
      },
      {
        id: "section-1-3",
        title: "Business Details",
        items: [
          { id: "item-1-3-1", text: "Target Market Definition - SME size ranges, industries", completed: false },
          { id: "item-1-3-2", text: "Geographic Focus - Local, national, or international scope", completed: false },
          { id: "item-1-3-3", text: "Revenue Model - Subscription tiers, pricing strategy", completed: false },
          { id: "item-1-3-4", text: "Company Structure - Roles and responsibilities", completed: false },
        ]
      }
    ]
  },
  {
    id: "agenda-2",
    title: "Development Framework & Meetings",
    timeEstimate: "30 minutes",
    sections: [
      {
        id: "section-2-1",
        title: "Regular Meeting Schedule",
        items: [
          { id: "item-2-1-1", text: "Product Development Meetings: Sunday, Tuesday, Thursday - Time slot and duration", completed: false },
          { id: "item-2-1-2", text: "Meeting format (in-person/virtual)", completed: false },
          { id: "item-2-1-3", text: "Agenda template for each meeting", completed: false },
          { id: "item-2-1-4", text: "Sprint Planning: Weekly completion day", completed: false },
          { id: "item-2-1-5", text: "Sprint duration (1-2 weeks)", completed: false },
          { id: "item-2-1-6", text: "Sprint review and retrospective format", completed: false },
          { id: "item-2-1-7", text: "Progress tracking tools", completed: false },
        ]
      },
      {
        id: "section-2-2",
        title: "Documentation & Content Strategy",
        items: [
          { id: "item-2-2-1", text: "Meeting Recording Setup - Tools and storage", completed: false },
          { id: "item-2-2-2", text: "Discussion Documentation - Template and responsibility", completed: false },
          { id: "item-2-2-3", text: "Content Creation Plan - Social media, blog posts, case studies", completed: false },
          { id: "item-2-2-4", text: "Social Media Strategy - Platform focus, posting schedule", completed: false },
        ]
      }
    ]
  },
  {
    id: "agenda-3",
    title: "Product Portfolio & Technology Stack",
    timeEstimate: "60 minutes",
    sections: [
      {
        id: "section-3-1",
        title: "SAAS Product Suite Definition",
        items: [
          { id: "item-3-1-1", text: "Project Management System (PMS) - Core features and modules", completed: false },
          { id: "item-3-1-2", text: "PMS Target user personas", completed: false },
          { id: "item-3-1-3", text: "PMS Competitive analysis", completed: false },
          { id: "item-3-1-4", text: "Learning Management System (LMS) - Educational features", completed: false },
          { id: "item-3-1-5", text: "LMS Integration capabilities", completed: false },
          { id: "item-3-1-6", text: "LMS Scalability requirements", completed: false },
          { id: "item-3-1-7", text: "Human Resource Management System (HRMS) - HR workflows", completed: false },
          { id: "item-3-1-8", text: "HRMS Compliance features", completed: false },
          { id: "item-3-1-9", text: "HRMS Reporting capabilities", completed: false },
        ]
      },
      {
        id: "section-3-2",
        title: "ERPNext Integration Analysis",
        items: [
          { id: "item-3-2-1", text: "Advantages: Open-source benefits", completed: false },
          { id: "item-3-2-2", text: "Advantages: Customization capabilities", completed: false },
          { id: "item-3-2-3", text: "Advantages: Cost-effectiveness", completed: false },
          { id: "item-3-2-4", text: "Advantages: Community support", completed: false },
          { id: "item-3-2-5", text: "Challenges: Technical constraints", completed: false },
          { id: "item-3-2-6", text: "Challenges: Customization complexity", completed: false },
          { id: "item-3-2-7", text: "Challenges: Performance considerations", completed: false },
          { id: "item-3-2-8", text: "Challenges: Support limitations", completed: false },
          { id: "item-3-2-9", text: "Implementation Strategy: Development approach", completed: false },
          { id: "item-3-2-10", text: "Implementation Strategy: Resource requirements", completed: false },
          { id: "item-3-2-11", text: "Implementation Strategy: Timeline estimation", completed: false },
        ]
      },
      {
        id: "section-3-3",
        title: "Technology Decisions",
        items: [
          { id: "item-3-3-1", text: "Development Stack - Frontend, backend, database", completed: false },
          { id: "item-3-3-2", text: "Infrastructure Plan - Hosting, scaling, security", completed: false },
          { id: "item-3-3-3", text: "Integration Requirements - APIs, third-party services", completed: false },
          { id: "item-3-3-4", text: "Security Framework - Data protection, compliance", completed: false },
        ]
      }
    ]
  },
  {
    id: "agenda-4",
    title: "Market Strategy & Customer Acquisition",
    timeEstimate: "45 minutes",
    sections: [
      {
        id: "section-4-1",
        title: "Target Audience Segmentation",
        items: [
          { id: "item-4-1-1", text: "Primary SME Categories: Manufacturing companies", completed: false },
          { id: "item-4-1-2", text: "Primary SME Categories: Service businesses", completed: false },
          { id: "item-4-1-3", text: "Primary SME Categories: Retail operations", completed: false },
          { id: "item-4-1-4", text: "Primary SME Categories: Professional services", completed: false },
          { id: "item-4-1-5", text: "Company Size Ranges: Employee count ranges", completed: false },
          { id: "item-4-1-6", text: "Company Size Ranges: Revenue brackets", completed: false },
          { id: "item-4-1-7", text: "Company Size Ranges: Geographic distribution", completed: false },
        ]
      },
      {
        id: "section-4-2",
        title: "Marketing Strategy Framework",
        items: [
          { id: "item-4-2-1", text: "Digital Marketing: Website and SEO strategy", completed: false },
          { id: "item-4-2-2", text: "Digital Marketing: Social media presence", completed: false },
          { id: "item-4-2-3", text: "Digital Marketing: Content marketing", completed: false },
          { id: "item-4-2-4", text: "Digital Marketing: Email campaigns", completed: false },
          { id: "item-4-2-5", text: "Partnership Strategy: Channel partners", completed: false },
          { id: "item-4-2-6", text: "Partnership Strategy: Technology integrations", completed: false },
          { id: "item-4-2-7", text: "Partnership Strategy: Industry associations", completed: false },
          { id: "item-4-2-8", text: "Sales Process: Lead generation", completed: false },
          { id: "item-4-2-9", text: "Sales Process: Demo and trial process", completed: false },
          { id: "item-4-2-10", text: "Sales Process: Conversion strategy", completed: false },
        ]
      },
      {
        id: "section-4-3",
        title: "Reshma Alam Integration Plan",
        items: [
          { id: "item-4-3-1", text: "Collaboration Timeline - When to bring in physical marketing", completed: false },
          { id: "item-4-3-2", text: "Handoff Process - Product readiness criteria", completed: false },
          { id: "item-4-3-3", text: "Marketing Collateral - What materials she'll need", completed: false },
          { id: "item-4-3-4", text: "Target Preparation - Customer profiles and market research", completed: false },
        ]
      }
    ]
  },
  {
    id: "agenda-5",
    title: "Product Differentiation & Brand Building",
    timeEstimate: "30 minutes",
    sections: [
      {
        id: "section-5-1",
        title: "Core Product Strengths",
        items: [
          { id: "item-5-1-1", text: "Data Security Framework: Encryption standards", completed: false },
          { id: "item-5-1-2", text: "Data Security Framework: Compliance certifications", completed: false },
          { id: "item-5-1-3", text: "Data Security Framework: Privacy protection", completed: false },
          { id: "item-5-1-4", text: "User Experience Excellence: UI/UX design principles", completed: false },
          { id: "item-5-1-5", text: "User Experience Excellence: User testing strategy", completed: false },
          { id: "item-5-1-6", text: "User Experience Excellence: Accessibility standards", completed: false },
          { id: "item-5-1-7", text: "Performance Optimization: Speed benchmarks", completed: false },
          { id: "item-5-1-8", text: "Performance Optimization: Scalability planning", completed: false },
          { id: "item-5-1-9", text: "Performance Optimization: Reliability targets", completed: false },
          { id: "item-5-1-10", text: "Customer Support Strategy: Support channels", completed: false },
          { id: "item-5-1-11", text: "Customer Support Strategy: Response time targets", completed: false },
          { id: "item-5-1-12", text: "Customer Support Strategy: Documentation and training", completed: false },
        ]
      },
      {
        id: "section-5-2",
        title: "Brand Building Strategy",
        items: [
          { id: "item-5-2-1", text: "Brand Positioning - How we want to be perceived", completed: false },
          { id: "item-5-2-2", text: "Competitive Advantages - What sets us apart", completed: false },
          { id: "item-5-2-3", text: "Brand Voice and Messaging - Communication style", completed: false },
          { id: "item-5-2-4", text: "Success Metrics - How we measure brand growth", completed: false },
        ]
      }
    ]
  },
  {
    id: "agenda-6",
    title: "Action Items & Next Steps",
    timeEstimate: "30 minutes",
    sections: [
      {
        id: "section-6-1",
        title: "Immediate Action Items (Next 2 Weeks)",
        items: [
          { id: "item-6-1-1", text: "Assign responsibility for company registration", completed: false },
          { id: "item-6-1-2", text: "Set up development environment and repositories", completed: false },
          { id: "item-6-1-3", text: "Create social media accounts and initial content", completed: false },
          { id: "item-6-1-4", text: "Begin market research and competitor analysis", completed: false },
        ]
      },
      {
        id: "section-6-2",
        title: "Short-term Goals (Next 3 Months)",
        items: [
          { id: "item-6-2-1", text: "Complete MVP for first product module", completed: false },
          { id: "item-6-2-2", text: "Establish brand identity and online presence", completed: false },
          { id: "item-6-2-3", text: "Build initial customer pipeline", completed: false },
          { id: "item-6-2-4", text: "Set up operational processes", completed: false },
        ]
      },
      {
        id: "section-6-3",
        title: "Resource Allocation",
        items: [
          { id: "item-6-3-1", text: "Budget planning for next 6 months", completed: false },
          { id: "item-6-3-2", text: "Role and responsibility matrix", completed: false },
          { id: "item-6-3-3", text: "Communication tools and processes", completed: false },
          { id: "item-6-3-4", text: "Progress tracking and reporting system", completed: false },
        ]
      }
    ]
  }
];

export const preparationItems = [
  { id: "prep-1", text: "Review this agenda 24 hours before meeting", completed: false },
  { id: "prep-2", text: "Prepare initial ideas for assigned topics", completed: false },
  { id: "prep-3", text: "Research 2-3 competitor companies", completed: false },
  { id: "prep-4", text: "Think about personal role preferences", completed: false },
  { id: "prep-5", text: "Prepare questions or concerns to discuss", completed: false },
];

export const materialsItems = [
  { id: "mat-1", text: "Laptops/devices for research and documentation", completed: false },
  { id: "mat-2", text: "Whiteboard or large paper for brainstorming", completed: false },
  { id: "mat-3", text: "Note-taking tools (shared document)", completed: false },
  { id: "mat-4", text: "Market research printouts", completed: false },
  { id: "mat-5", text: "Competitor analysis examples", completed: false },
];

export const successMetrics = [
  { id: "success-1", text: "Clear company name and identity decided", completed: false },
  { id: "success-2", text: "Technology stack and architecture agreed upon", completed: false },
  { id: "success-3", text: "Marketing strategy framework established", completed: false },
  { id: "success-4", text: "Roles and responsibilities defined", completed: false },
  { id: "success-5", text: "Next 30 days action plan created", completed: false },
  { id: "success-6", text: "Everyone leaves with clear understanding of their commitments", completed: false },
];