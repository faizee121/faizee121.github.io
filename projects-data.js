/*
  Muhammad Faizan - Cloud & DevOps Portfolio Projects
  Enhanced data file with detailed project information
*/

export const projectsData = [
  // Professional Work Projects
  {
    id: 'waslproperty',
    title: 'WaslProperty – Cloud Architecture',
    category: 'Platform Engineering',
    description: 'Designed a container-based AWS platform using ECS Fargate, ECR, RDS PostgreSQL and Terraform, with separate staging and production workflows and controlled production approvals.',
    fullDescription: 'Built a scalable, secure, and cost-optimized cloud platform for WaslProperty using modern AWS services. The architecture leverages ECS Fargate for serverless containers, ECR for image management, and RDS PostgreSQL for managed databases. Infrastructure is provisioned entirely with Terraform using multi-environment modules. CI/CD pipelines implement blue-green deployments with manual approval gates for production.',
    architecture: [
      'ECS Fargate for serverless container orchestration',
      'ECR for Docker image repository with lifecycle policies',
      'RDS PostgreSQL with Multi-AZ for high availability',
      'Terraform multi-environment modules (dev, staging, prod)',
      'GitHub Actions CI/CD with approval gates',
      'Application Load Balancer with WAF integration'
    ],
    technologies: ['AWS', 'ECS Fargate', 'ECR', 'RDS', 'Terraform', 'GitHub Actions', 'Application Load Balancer', 'WAF'],
    outcomes: [
      'Zero-downtime deployments via blue-green strategy',
      'Automated security scanning in CI pipeline',
      'Cost optimization through Fargate Spot for dev workloads',
      'Infrastructure drift detection with weekly checks'
    ],
    featured: true
  },
  {
    id: 'cost-dashboard',
    title: 'AWS Cost Visibility Dashboard',
    category: 'Cost Optimisation',
    description: 'Built a cost visibility workflow around AWS Cost and Usage Report data to identify underused resources, improve tagging visibility and support informed cleanup decisions.',
    fullDescription: 'Developed an automated cost visibility solution that processes AWS Cost and Usage Reports (CUR) to provide actionable insights into cloud spending. The solution identifies underutilized resources, tracks tagging compliance, and enables data-driven cleanup decisions across multi-account AWS organizations.',
    architecture: [
      'AWS CUR delivered to S3 with Athena for querying',
      'Lambda functions for automated data processing',
      'QuickSight dashboards for executive reporting',
      'EventBridge for scheduled cost analysis runs',
      'SNS notifications for cost anomaly alerts',
      'Cross-account IAM roles for centralized access'
    ],
    technologies: ['AWS CUR', 'Athena', 'Lambda', 'QuickSight', 'EventBridge', 'SNS', 'Python', 'Terraform'],
    outcomes: [
      'Identified 30%+ cost savings opportunities',
      'Automated monthly cost allocation reporting',
      'Tagging compliance improved from 40% to 85%',
      'Real-time anomaly detection for unexpected spend'
    ],
    featured: true
  },
  {
    id: 'region-migration',
    title: 'AWS Region Migration (UAE → Mumbai)',
    category: 'Cloud Migration',
    description: 'Supported production migration from AWS Middle East (UAE) region to Mumbai with attention to service continuity, infrastructure readiness and operational validation.',
    fullDescription: 'Led the infrastructure migration of production workloads from AWS Middle East (Bahrain/UAE) to Asia Pacific (Mumbai) region. The migration involved VPC peering, database replication, DNS cutover, and zero-downtime application migration using blue-green deployment patterns.',
    architecture: [
      'VPC peering for cross-region connectivity',
      'RDS cross-region read replicas for database sync',
      'Route 53 weighted routing for gradual traffic shift',
      'EC2 AMI copy and launch template migration',
      'CloudWatch dashboards for migration monitoring',
      'Automated rollback procedures with health checks'
    ],
    technologies: ['AWS', 'EC2', 'RDS', 'Route 53', 'VPC', 'CloudWatch', 'Lambda', 'Terraform'],
    outcomes: [
      'Zero-downtime production migration completed',
      'Latency improved by 40% for Asia-Pacific users',
      'Cost reduction of 22% on compute resources',
      'Full rollback capability maintained throughout'
    ],
    featured: true
  },
  {
    id: 'security-readiness',
    title: 'SOC 2 Security Readiness',
    category: 'Security & Compliance',
    description: 'Implemented AWS security and compliance dashboards covering IAM, CloudTrail, GuardDuty, AWS Config and infrastructure controls.',
    fullDescription: 'Implemented comprehensive security and compliance monitoring for SOC 2 Type II readiness. Built automated compliance dashboards that continuously assess AWS infrastructure against security best practices and regulatory requirements.',
    architecture: [
      'AWS Config rules for continuous compliance',
      'CloudTrail multi-region logging with S3 encryption',
      'GuardDuty for threat detection across accounts',
      'Security Hub for centralized findings',
      'IAM Access Analyzer for policy validation',
      'Custom Lambda checks for organizational policies'
    ],
    technologies: ['AWS Config', 'CloudTrail', 'GuardDuty', 'Security Hub', 'IAM', 'Lambda', 'S3', 'SNS'],
    outcomes: [
      'Achieved SOC 2 Type II readiness',
      '100% CloudTrail coverage across all regions',
      'Automated drift detection for 300+ resources',
      'Reduced compliance audit preparation time by 80%'
    ],
    featured: true
  },
  {
    id: 'callsign-infra',
    title: 'Cloud Infrastructure Operations (Callsign)',
    category: 'Professional Experience',
    description: 'Contribute to AWS infrastructure operations and production environment support. Worked on production region migration, cost visibility workflows and security compliance dashboards.',
    fullDescription: 'Day-to-day operations and strategic improvements for Callsign\'s AWS infrastructure. Includes managing EKS clusters, Terraform automation, CI/CD pipelines, and production incident response.',
    architecture: [
      'EKS clusters with managed node groups',
      'Terraform for all infrastructure changes',
      'GitHub Actions for CI/CD pipelines',
      'Prometheus/Grafana for observability',
      'ExternalDNS for DNS automation',
      'Cert-Manager for TLS certificate management'
    ],
    technologies: ['AWS', 'EKS', 'Terraform', 'GitHub Actions', 'Prometheus', 'Grafana', 'Helm', 'ArgoCD'],
    outcomes: [
      '99.5% EKS workload uptime maintained',
      'Infrastructure changes fully automated via PRs',
      'Mean time to recovery reduced by 60%',
      'Cost optimization saving $50K+ annually'
    ],
    featured: false
  },

  // AI Engineering Projects
  {
    id: 'aws-ai-chatbot',
    title: 'AWS AI Chatbot Assistant',
    category: 'AI & Machine Learning',
    description: 'A conversational AI assistant for AWS operations built on Amazon Bedrock and Lambda, enabling natural language queries for resource status, cost monitoring, and incident troubleshooting.',
    fullDescription: 'An intelligent DevOps assistant that lets engineers query AWS infrastructure using natural language. The chatbot integrates with Bedrock (Claude 3 Sonnet), Lambda for tool execution, and provides real-time resource insights, cost analysis, and incident guidance.',
    architecture: [
      'Amazon Bedrock (Claude 3 Sonnet) for LLM',
      'Lambda functions for AWS API integrations',
      'API Gateway for REST endpoints',
      'DynamoDB for conversation history',
      'Step Functions for complex workflows',
      'CloudWatch for monitoring and logging'
    ],
    technologies: ['Amazon Bedrock', 'Lambda', 'API Gateway', 'DynamoDB', 'Step Functions', 'Python', 'Terraform', 'AWS SDK'],
    outcomes: [
      'Natural language queries for 50+ AWS resource types',
      'Automated incident runbook suggestions',
      'Cost anomaly explanations in plain English',
      'Integration with Slack for team notifications'
    ],
    featured: true,
    aiProject: true
  },
  {
    id: 'ai-cost-analyzer',
    title: 'AI-Powered Cost Analyzer',
    category: 'AI & Cost Optimization',
    description: 'An AI assistant that analyzes AWS spending patterns, identifies anomalies, and provides actionable recommendations for cost reduction using CUR data and predictive analytics.',
    fullDescription: 'An ML-powered cost optimization engine that goes beyond basic CUR analysis. It uses time-series forecasting to predict future spend, detect seasonal patterns, and recommend specific optimization actions with ROI estimates.',
    architecture: [
      'SageMaker for model training and inference',
      'Athena for CUR data processing',
      'EventBridge for scheduled predictions',
      'Lambda for recommendation engine',
      'QuickSight for executive dashboards',
      'SNS for proactive alerts'
    ],
    technologies: ['SageMaker', 'Athena', 'Lambda', 'QuickSight', 'Python', 'scikit-learn', 'Prophet', 'Terraform'],
    outcomes: [
      'Predictive spend forecasting with high accuracy',
      'Automated rightsizing recommendations',
      'Reserved Instance optimization planning',
      'Anomaly detection with root cause analysis'
    ],
    featured: false,
    aiProject: true
  },
  {
    id: 'ai-infra-monitor',
    title: 'AI-Powered Infrastructure Monitoring',
    category: 'AI & Observability',
    description: 'An intelligent observability platform that uses ML to detect anomalies, correlate events, and provide root-cause analysis for infrastructure incidents.',
    fullDescription: 'An AI-enhanced observability solution that moves beyond threshold-based alerting. The system learns normal system behavior, detects subtle anomalies, correlates across metrics/logs/traces, and suggests probable root causes for incidents.',
    architecture: [
      'OpenTelemetry for unified telemetry collection',
      'Prometheus for metrics storage',
      'ML models for anomaly detection (Isolation Forest, LSTM)',
      'Vector database for log embeddings (RAG)',
      'Grafana for visualization',
      'AlertManager with AI-enhanced routing'
    ],
    technologies: ['OpenTelemetry', 'Prometheus', 'Grafana', 'Python', 'PyTorch', 'Loki', 'Tempo', 'Terraform'],
    outcomes: [
      'Intelligent alert grouping to cut alert fatigue',
      'Rapid detection and alerting for critical issues',
      'Automated incident correlation across services',
      'Natural language incident summaries for stakeholders'
    ],
    featured: false,
    aiProject: true
  },
  {
    id: 'rag-knowledge-assistant',
    title: 'RAG-Based Technical Knowledge Assistant',
    category: 'AI & Knowledge Management',
    description: 'A Retrieval-Augmented Generation (RAG) system for internal technical documentation, runbooks, and architecture decisions using vector embeddings and LLMs.',
    fullDescription: 'An internal knowledge assistant that indexes Confluence, GitHub, and Notion content into a vector database, enabling engineers to ask natural language questions and receive accurate, cited answers with source references.',
    architecture: [
      'Bedrock Titan Embeddings for vector generation',
      'OpenSearch Serverless for vector storage',
      'Bedrock (Claude) for answer generation',
      'Lambda for ingestion pipelines',
      'EventBridge for scheduled re-indexing',
      'API Gateway for query interface'
    ],
    technologies: ['Amazon Bedrock', 'OpenSearch Serverless', 'Lambda', 'EventBridge', 'API Gateway', 'Python', 'LangChain', 'Terraform'],
    outcomes: [
      'Fast, cited answers across large document sets',
      'Highly accurate answers with source citations',
      'Automatic updates from source systems',
      'Reduced onboarding time for new engineers'
    ],
    featured: false,
    aiProject: true
  },
  {
    id: 'ai-incident-analyzer',
    title: 'Intelligent Incident Analysis & RCA',
    category: 'AI & Incident Response',
    description: 'An AI system that automatically analyzes incident timelines, correlates metrics and logs, and generates root cause analysis reports with remediation suggestions.',
    fullDescription: 'An AI-driven incident response platform that ingests PagerDuty/Slack incident data, CloudWatch metrics, CloudTrail logs, and deployment history to produce automated root cause analysis with actionable remediation steps.',
    architecture: [
      'EventBridge for incident data ingestion',
      'Lambda for timeline reconstruction',
      'Bedrock for narrative generation',
      'S3 for incident artifact storage',
      'Step Functions for orchestration',
      'Slack/PagerDuty integrations'
    ],
    technologies: ['EventBridge', 'Lambda', 'Bedrock', 'S3', 'Step Functions', 'Slack SDK', 'PagerDuty API', 'Terraform'],
    outcomes: [
      'Automated RCA drafts within minutes of resolution',
      'Cross-reference similar historical incidents',
      'Remediation playbook suggestions',
      'Postmortem generation with stakeholder summaries'
    ],
    featured: false,
    aiProject: true
  }
];

export const certificationsData = [
  {
    name: 'AWS Certified Cloud Practitioner',
    description: 'Foundational AWS knowledge and cloud concepts',
    icon: 'award',
    color: '#FF9900',
    year: '2022'
  },
  {
    name: 'AWS Certified Solutions Architect – Associate',
    description: 'Designing scalable, secure, and cost-effective systems on AWS',
    icon: 'layout',
    color: '#FF9900',
    year: '2023'
  },
  {
    name: 'AWS Certified SysOps Administrator – Associate',
    description: 'Operations, automation, and deployment on AWS',
    icon: 'cpu',
    color: '#FF9900',
    year: '2023'
  },
  {
    name: 'Certified Kubernetes Administrator (CKA)',
    description: 'Kubernetes cluster administration and troubleshooting',
    icon: 'boxes',
    color: '#326CE5',
    year: '2024'
  }
];