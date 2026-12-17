import { Monitor, Network, Cog, Settings, Briefcase } from 'lucide-react'

export const solutions = [
    {
        slug: 'software-development',
        title: 'Software Development',
        overview: 'We design, build and maintain custom software around how your business actually works: web apps, mobile apps, internal tools and APIs, built to stay fast and reliable as you grow.',
        benefits: ['Tailored to your workflow, not the other way around', 'Clean, documented code you fully own', 'Tested and reviewed before every release'],
        description: 'Custom software systems built for scalability and performance.',
        details: ['Web & mobile apps', 'APIs & integrations', 'Cloud deployment', 'Maintenance & support'],
        cardIcon: Monitor,
        menuIcon: Monitor,
    },
    {
        slug: 'it-consultancy',
        title: 'IT Consultancy',
        overview: 'We assess your current systems, find the gaps and risks, and give you a practical roadmap for modernising your technology, with clear priorities and no jargon.',
        benefits: ['Independent, vendor-neutral advice', 'A prioritised roadmap you can act on', 'Reduced risk and technology cost'],
        description: 'Technology consulting for digital transformation.',
        details: ['Architecture review', 'Technology roadmaps', 'Security audits', 'Team training'],
        cardIcon: Network,
        menuIcon: Settings,
    },
    {
        slug: 'business-automation',
        title: 'Business Automation',
        overview: 'We remove repetitive manual work by connecting your tools and automating workflows, approvals and reports, so your team can focus on work that matters.',
        benefits: ['Fewer manual errors and delays', 'Real-time reporting and visibility', 'Systems that talk to each other'],
        description: 'Streamline operations through advanced automation solutions.',
        details: ['Workflow automation', 'Reporting dashboards', 'System integration', 'Process optimization'],
        cardIcon: Cog,
        menuIcon: Briefcase,
    },
]
