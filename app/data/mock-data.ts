export type ArticleStatus = "published" | "draft" | "archived";
export type MessageStatus = "unread" | "read" | "resolved";
export type UserRole = "Admin" | "Editor" | "Moderator" | "Viewer";
export type UserStatus = "active" | "inactive";

export interface Article {
  id: string;
  title: string;
  author: string;
  status: ArticleStatus;
  category: string;
  date: string;
  views: number;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  indexable?: boolean;
}

export interface Message {
  id: string;
  sender: string;
  email: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  status: MessageStatus;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastLogin: string;
  avatar: string;
}

export interface AccessLevel {
  id: string;
  role: UserRole;
  permissions: Record<string, boolean>;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Getting Started with Modern Web Development",
    author: "Alice Johnson",
    status: "published",
    category: "Technology",
    date: "2026-07-01",
    views: 3842,
    metaTitle: "Getting Started with Modern Web Development | TechBlog",
    metaDescription: "A comprehensive guide to modern web development tools, frameworks, and best practices for 2026.",
    keywords: "web development, javascript, react, typescript",
    indexable: true,
  },
  {
    id: "2",
    title: "10 SEO Tips to Boost Your Website Traffic",
    author: "Bob Martinez",
    status: "published",
    category: "SEO",
    date: "2026-06-28",
    views: 5210,
    metaTitle: "10 SEO Tips to Boost Traffic | TechBlog",
    metaDescription: "Actionable SEO strategies to improve your search engine ranking and drive organic traffic.",
    keywords: "SEO, traffic, google ranking, optimization",
    indexable: true,
  },
  {
    id: "3",
    title: "Understanding Cloud Architecture Patterns",
    author: "Clara Smith",
    status: "draft",
    category: "Cloud",
    date: "2026-07-05",
    views: 0,
    metaTitle: "",
    metaDescription: "",
    keywords: "",
    indexable: false,
  },
  {
    id: "4",
    title: "Building Scalable APIs with Node.js",
    author: "David Lee",
    status: "published",
    category: "Backend",
    date: "2026-06-20",
    views: 2109,
    metaTitle: "Scalable APIs with Node.js | TechBlog",
    metaDescription: "Learn how to design and build high-performance REST APIs using Node.js and Express.",
    keywords: "nodejs, API, backend, REST",
    indexable: true,
  },
  {
    id: "5",
    title: "Designing Accessible UI Components",
    author: "Emma Davis",
    status: "archived",
    category: "Design",
    date: "2026-05-15",
    views: 889,
    metaTitle: "Accessible UI Design | TechBlog",
    metaDescription: "How to build UI components that meet WCAG accessibility standards.",
    keywords: "accessibility, WCAG, UI, design",
    indexable: false,
  },
  {
    id: "6",
    title: "Introduction to TypeScript for JavaScript Developers",
    author: "Alice Johnson",
    status: "published",
    category: "Technology",
    date: "2026-07-03",
    views: 1547,
    metaTitle: "TypeScript Introduction | TechBlog",
    metaDescription: "A beginner-friendly guide to TypeScript for JavaScript developers.",
    keywords: "typescript, javascript, types, development",
    indexable: true,
  },
];

export const messages: Message[] = [
  {
    id: "1",
    sender: "James Wilson",
    email: "james.wilson@email.com",
    subject: "Partnership Inquiry",
    preview: "Hi, I'm interested in exploring a potential partnership between our companies...",
    body: "Hi, I'm interested in exploring a potential partnership between our companies. We specialize in content marketing and believe there could be a great synergy. Could we schedule a call this week to discuss further? Looking forward to hearing from you.",
    date: "2026-07-07T09:30:00",
    status: "unread",
  },
  {
    id: "2",
    sender: "Sarah Chen",
    email: "s.chen@techcorp.io",
    subject: "Bug Report - Article Editor",
    preview: "Found an issue when saving articles with special characters in the title...",
    body: "Found an issue when saving articles with special characters in the title. When I include an ampersand (&) or quotation marks, the save fails with a 500 error. This is blocking our editorial workflow. Please fix ASAP.",
    date: "2026-07-06T14:15:00",
    status: "unread",
  },
  {
    id: "3",
    sender: "Michael Torres",
    email: "m.torres@newsletter.com",
    subject: "Newsletter Collaboration",
    preview: "We run a weekly newsletter with 50k subscribers and would love to feature...",
    body: "We run a weekly newsletter with 50k subscribers and would love to feature some of your articles. We'd provide full attribution and backlinks. This could significantly boost your readership. Let me know if you're interested!",
    date: "2026-07-05T11:00:00",
    status: "read",
  },
  {
    id: "4",
    sender: "Linda Park",
    email: "linda@designstudio.com",
    subject: "Advertising Rates",
    preview: "Could you share your current advertising packages and rates for banner...",
    body: "Could you share your current advertising packages and rates for banner ads and sponsored content? We have a Q3 budget ready to allocate. Please send over a media kit when you get a chance.",
    date: "2026-07-04T16:45:00",
    status: "resolved",
  },
  {
    id: "5",
    sender: "Tom Baker",
    email: "tombaker@freelance.net",
    subject: "Guest Post Submission",
    preview: "I'm a freelance writer with 8 years of experience in tech journalism...",
    body: "I'm a freelance writer with 8 years of experience in tech journalism. I'd love to contribute a guest post to your platform. My proposed topic is 'The Future of AI in Content Creation'. I have samples available upon request.",
    date: "2026-07-03T08:20:00",
    status: "read",
  },
  {
    id: "6",
    sender: "Anna Kowalski",
    email: "anna.k@startupxyz.com",
    subject: "Press Coverage Request",
    preview: "Our startup just launched a product that I think your readers would love...",
    body: "Our startup just launched a product that I think your readers would love. We've developed an AI tool for automated content optimization and just closed our seed round. Would love to get some coverage or even a review piece. Happy to offer exclusive access.",
    date: "2026-07-02T13:00:00",
    status: "resolved",
  },
];

export const users: User[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice.johnson@admin.com",
    role: "Admin",
    status: "active",
    lastLogin: "2026-07-07T08:00:00",
    avatar: "AJ",
  },
  {
    id: "2",
    name: "Bob Martinez",
    email: "bob.martinez@admin.com",
    role: "Editor",
    status: "active",
    lastLogin: "2026-07-06T15:30:00",
    avatar: "BM",
  },
  {
    id: "3",
    name: "Clara Smith",
    email: "clara.smith@admin.com",
    role: "Editor",
    status: "active",
    lastLogin: "2026-07-07T07:45:00",
    avatar: "CS",
  },
  {
    id: "4",
    name: "David Lee",
    email: "david.lee@admin.com",
    role: "Moderator",
    status: "active",
    lastLogin: "2026-07-05T12:00:00",
    avatar: "DL",
  },
  {
    id: "5",
    name: "Emma Davis",
    email: "emma.davis@admin.com",
    role: "Viewer",
    status: "inactive",
    lastLogin: "2026-06-20T09:00:00",
    avatar: "ED",
  },
  {
    id: "6",
    name: "Frank Nguyen",
    email: "frank.nguyen@admin.com",
    role: "Moderator",
    status: "active",
    lastLogin: "2026-07-06T11:00:00",
    avatar: "FN",
  },
];

export const accessLevels: AccessLevel[] = [
  {
    id: "1",
    role: "Admin",
    permissions: {
      "view_dashboard": true,
      "manage_articles": true,
      "publish_articles": true,
      "manage_messages": true,
      "manage_seo": true,
      "manage_users": true,
      "manage_access_levels": true,
      "delete_content": true,
    },
  },
  {
    id: "2",
    role: "Editor",
    permissions: {
      "view_dashboard": true,
      "manage_articles": true,
      "publish_articles": true,
      "manage_messages": false,
      "manage_seo": true,
      "manage_users": false,
      "manage_access_levels": false,
      "delete_content": false,
    },
  },
  {
    id: "3",
    role: "Moderator",
    permissions: {
      "view_dashboard": true,
      "manage_articles": false,
      "publish_articles": false,
      "manage_messages": true,
      "manage_seo": false,
      "manage_users": false,
      "manage_access_levels": false,
      "delete_content": false,
    },
  },
  {
    id: "4",
    role: "Viewer",
    permissions: {
      "view_dashboard": true,
      "manage_articles": false,
      "publish_articles": false,
      "manage_messages": false,
      "manage_seo": false,
      "manage_users": false,
      "manage_access_levels": false,
      "delete_content": false,
    },
  },
];

export const permissionLabels: Record<string, string> = {
  "view_dashboard": "View Dashboard",
  "manage_articles": "Manage Articles",
  "publish_articles": "Publish Articles",
  "manage_messages": "Manage Messages",
  "manage_seo": "Manage SEO",
  "manage_users": "Manage Users",
  "manage_access_levels": "Manage Access Levels",
  "delete_content": "Delete Content",
};

export const recentActivity = [
  { id: "1", action: "Article Published", detail: "Getting Started with Modern Web Development", user: "Alice Johnson", time: "2 hours ago", type: "article" },
  { id: "2", action: "New Message", detail: "Partnership Inquiry from James Wilson", user: "System", time: "3 hours ago", type: "message" },
  { id: "3", action: "User Created", detail: "Frank Nguyen added as Moderator", user: "Alice Johnson", time: "5 hours ago", type: "user" },
  { id: "4", action: "Article Updated", detail: "10 SEO Tips to Boost Your Website Traffic", user: "Bob Martinez", time: "1 day ago", type: "article" },
  { id: "5", action: "Message Resolved", detail: "Advertising Rates inquiry closed", user: "David Lee", time: "2 days ago", type: "message" },
  { id: "6", action: "SEO Updated", detail: "Meta tags updated for Building Scalable APIs", user: "Clara Smith", time: "2 days ago", type: "seo" },
];
