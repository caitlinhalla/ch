import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExternalLink as ExternalLinkIcon } from "lucide-react"
import type { BlogPost } from "@/types/BlogPost"
import { BlogPostCard } from "@/components/BlogPostCard"
import { ExternalLink } from "@/components/ExternalLink"
import { PageHeader } from "@/components/PageHeader"
import { formatPostDate } from "@/lib/format"

interface BlogPostsByPlatform {
  splunkCommunity: BlogPost[]
  splunk: BlogPost[]
  newRelic: BlogPost[]
}

export default function Writing() {
  const blogPostsByPlatform: BlogPostsByPlatform = {
    // All of Caitlin's posts on the Splunk Community blog (author id 269842), with
    // dates and read times from the community API.
    splunkCommunity: [
      {
        title: "Which Splunk AI cost tool do I need? Token and Cost Monitoring vs. Tokenomics vs. Token Meter",
        description: "\"What are we spending on AI?\" is really several questions. This post maps each one to the right tool: AI Token and Cost Monitoring, Tokenomics, or the open-source Token Meter.",
        date: "2026-12-03",
        readTime: "6 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Which-Splunk-AI-cost-tool-do-I-need-Token-and-Cost-Monitoring-vs/ba-p/764929",
      },
      {
        title: "Kubernetes Alerts That Work Out of the Box with AutoDetect detectors in Splunk Observability Cloud",
        description: "How the October AutoDetect release reworked seven Kubernetes detectors to cut false positives, so on-call engineers stop getting paged for deployments that were never really down.",
        date: "2026-11-19",
        readTime: "6 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Kubernetes-Alerts-That-Work-Out-of-the-Box-with-AutoDetect/ba-p/764699",
      },
      {
        title: "How to Break a Kubernetes Pod on Purpose and Let the AI Troubleshooting Agent Find the Root Cause",
        description: "A reproducible demo: deploy an image tag that doesn't exist, let a detector fire on the pending pod, and watch the AI Troubleshooting Agent work out the root cause before you apply the fix yourself.",
        date: "2026-11-12",
        readTime: "6 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/How-to-Break-a-Kubernetes-Pod-on-Purpose-and-Let-the-AI/ba-p/764602",
      },
      {
        title: "How to Monitor AI Agents with Splunk Agent Observability",
        description: "A request can succeed and still give a bad answer. Using a travel-planning AI app, this post shows the extra signals AI workloads need: which agent and tools ran, retrieval quality, cost, and answer quality.",
        date: "2026-10-22",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/How-to-Monitor-AI-Agents-with-Splunk-Agent-Observability/ba-p/764305",
      },
      {
        title: "Meet Splunk Observability Studio: AI-Assisted OpenTelemetry Instrumentation Without Leaving Your IDE",
        description: "Instrumentation usually lands in the backlog until production breaks. Splunk Observability Studio moves OpenTelemetry work into the IDE, where an AI coding agent can add spans and metrics as the code is written.",
        date: "2026-10-08",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Meet-Splunk-Observability-Studio-AI-Assisted-OpenTelemetry/ba-p/763908",
      },
      {
        title: "Kick the Tires Before You Commit: A Hands-On Tour of the Splunk Observability Cloud Playground",
        description: "A hands-on tour of the Splunk Observability Cloud Playground: the whole platform against pre-populated data, with no trial clock, credit card, or sales call.",
        date: "2026-06-11",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Kick-the-Tires-Before-You-Commit-A-Hands-On-Tour-of-the-Splunk/ba-p/761478",
      },
      {
        title: "Hands-On: Easily Upgrade Your Splunk Java Agent to Enable Application Security",
        description: "The code-level companion to the Secure Application guide: upgrading a Java app from the standard Splunk OTel Java agent to the Secure Application agent, with the full git diff.",
        date: "2026-04-16",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Hands-On-Easily-Upgrade-Your-Splunk-Java-Agent-to-Enable/ba-p/760161",
      },
      {
        title: "What's New in Kubernetes Monitoring in Splunk Observability Cloud",
        description: "A walkthrough of the latest Kubernetes monitoring updates in Splunk Observability Cloud, built to cut noise, speed up navigation, and lower mean time to resolution.",
        date: "2026-03-26",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/What-s-New-in-Kubernetes-Monitoring-in-Splunk-Observability/ba-p/759592",
      },
      {
        title: "Your New Teammates: Splunk Observability Cloud AI Troubleshooting Agent and Remediation Plan",
        description: "How the AI Troubleshooting Agent analyzes metrics, logs, and traces to find a root cause before a responder opens the alert, and how the Remediation Plan turns that into step-by-step fixes.",
        date: "2026-03-12",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Your-New-Teammates-Splunk-Observability-Cloud-AI-Troubleshooting/ba-p/759159",
      },
      {
        title: "How to Detect Runtime Vulnerabilities in Splunk Observability Cloud with Secure Application",
        description: "What Secure Application is, why runtime vulnerability detection belongs next to your APM data, and a step-by-step guide to enabling it for Java services.",
        date: "2026-02-26",
        readTime: "7 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/How-to-Detect-Runtime-Vulnerabilities-in-Splunk-Observability/ba-p/758647",
      },
      {
        title: "AI-Powered Splunk Database Monitoring",
        description: "Using the Splunk AI Assistant in Database Monitoring to break down complex queries, suggest rewrites, and explain why each optimization helps.",
        date: "2026-02-24",
        readTime: "2 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/AI-Powered-Splunk-Database-Monitoring/ba-p/758514",
      },
      {
        title: "Splunk Database Monitoring",
        description: "A closer look at Splunk Database Monitoring: finding slow and inefficient queries, tying application issues to specific queries, and speeding up fixes.",
        date: "2026-02-17",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Database-Monitoring/ba-p/758333",
      },
      {
        title: "The OpenTelemetry Certified Associate (OTCA) Exam",
        description: "What the Linux Foundation's OpenTelemetry Certified Associate exam covers, who it's for, and how to prepare for it.",
        date: "2026-02-03",
        readTime: "8 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/The-OpenTelemetry-Certified-Associate-OTCA-Exam/ba-p/757779",
      },
      {
        title: "Accelerating Observability as Code with the Splunk AI Assistant",
        description: "How the Splunk AI Assistant can generate Terraform for charts and dashboards, making an Observability as Code practice even faster to build.",
        date: "2025-12-10",
        readTime: "2 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Accelerating-Observability-as-Code-with-the-Splunk-AI-Assistant/ba-p/756276",
      },
      {
        title: ".conf25 technical session recap of Observability for Gen AI: Monitoring LLM Applications with OpenTelemetry and Splunk",
        description: "A write-up of the standing-room-only .conf25 session on monitoring LLM applications: building a RAG app and treating it like any other observable, measurable production service.",
        date: "2025-12-04",
        readTime: "9 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/conf25-technical-session-recap-of-Observability-for-Gen-AI/ba-p/756102",
      },
      {
        title: "Splunk Observability as Code: From Zero to Dashboard",
        description: "A starter template and walkthrough for managing Splunk Observability Cloud dashboards with OpenTofu/Terraform, from an empty repo to a working dashboard.",
        date: "2025-11-13",
        readTime: "1 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-as-Code-From-Zero-to-Dashboard/ba-p/755310",
      },
      {
        title: "Automatic Discovery Part 3: Practical Use Cases",
        description: "Automatic Discovery beyond the basics: multi-tenant databases, microservice architectures, and monitoring an entire application stack without hand-written configuration.",
        date: "2025-11-06",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Automatic-Discovery-Part-3-Practical-Use-Cases/ba-p/755126",
      },
      {
        title: "Automatic Discovery Part 2: Setup and Best Practices",
        description: "Enabling Automatic Discovery in Kubernetes with Helm, plus the configuration patterns and security considerations that avoid the most common setup pitfalls.",
        date: "2025-10-30",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Automatic-Discovery-Part-2-Setup-and-Best-Practices/ba-p/754739",
      },
      {
        title: "Automatic Discovery Part 1: What is Automatic Discovery in Splunk Observability Cloud and Why It Matters",
        description: "Why manually configuring monitoring for every new database or cache doesn't scale, and how Automatic Discovery in the Splunk OpenTelemetry Collector removes that toil.",
        date: "2025-10-23",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Automatic-Discovery-Part-1-What-is-Automatic-Discovery-in-Splunk/ba-p/754502",
      },
      {
        title: "Splunk Decoded: Business Transactions vs Business IQ",
        description: "When every server is green but revenue is down: how Business Transactions and Business iQ connect technical performance to business impact.",
        date: "2025-10-15",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Decoded-Business-Transactions-vs-Business-IQ/ba-p/754142",
      },
      {
        title: "Splunk Decoded: Service Maps vs Service Analyzer Tree View vs Flow Maps",
        description: "Service Maps, the Service Analyzer tree view, or Flow Maps? Which view to start an investigation from depends on your team and the question you're asking.",
        date: "2025-10-09",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Decoded-Service-Maps-vs-Service-Analyzer-Tree-View-vs/ba-p/753933",
      },
      {
        title: "Splunk Decoded: What’s the difference between AlwaysOn Profiling and Call Graphs?",
        description: "AlwaysOn Profiling or Call Graphs? How each one helps find a slowdown, and when to reach for which.",
        date: "2025-10-02",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Decoded-What-s-the-difference-between-AlwaysOn-Profiling/ba-p/753663",
      },
      {
        title: "Manual Instrumentation with Splunk Observability Cloud: Implementing the OpenTelemetry Collector",
        description: "The last part of the Manual Instrumentation series: moving the Worms in Space app from direct-to-cloud export to a production-ready OpenTelemetry Collector pipeline.",
        date: "2025-09-24",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Manual-Instrumentation-with-Splunk-Observability-Cloud/ba-p/753461",
      },
      {
        title: "Observability for AI Applications: Troubleshooting Latency",
        description: "How to troubleshoot latency in an application built on locally hosted LLMs, using Splunk APM to see whether slow responses come from the model or the services around it.",
        date: "2025-09-18",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Observability-for-AI-Applications-Troubleshooting-Latency/ba-p/753168",
      },
      {
        title: "Manual Instrumentation with Splunk Observability Cloud: How to Instrument Frontend Applications",
        description: "Part three of the Manual Instrumentation series: adding Splunk RUM and custom business-logic spans to the React front end of a full-stack app.",
        date: "2025-09-04",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Manual-Instrumentation-with-Splunk-Observability-Cloud-How-to/ba-p/752642",
      },
      {
        title: "Manual Instrumentation with Splunk Observability Cloud: How to Instrument Backend Applications",
        description: "Part two of the Manual Instrumentation series: instrumenting the backend of a real, un-instrumented full-stack app with OpenTelemetry, commit by commit.",
        date: "2025-08-28",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Manual-Instrumentation-with-Splunk-Observability-Cloud-How-to/ba-p/752186",
      },
      {
        title: "Manual Instrumentation with Splunk Observability Cloud: The What and Why",
        description: "Part one of the Manual Instrumentation series: what manual instrumentation is, and why it adds visibility that auto-instrumentation alone can't give you.",
        date: "2025-08-20",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Manual-Instrumentation-with-Splunk-Observability-Cloud-The-What/ba-p/751816",
      },
      {
        title: "How To Build a Self-Service Observability Practice with Splunk Observability Cloud",
        description: "A practical guide to self-service observability: team structure, access control, and the building blocks that let teams own their own observability.",
        date: "2025-07-21",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/How-To-Build-a-Self-Service-Observability-Practice-with-Splunk/ba-p/750103",
      },
      {
        title: "Splunk Observability Cloud's AI Assistant in Action Series: Observability as Code",
        description: "The final post in the AI Assistant in Action series: using the Splunk AI Assistant to generate Observability as Code.",
        date: "2025-07-02",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747444",
      },
      {
        title: "Splunk Observability Cloud's AI Assistant in Action Series: Onboarding New Hires & Users of Splunk Observability Cloud",
        description: "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this fifth post, we'll see how the AI Assistant simplifies the process of onboarding new hires or those new to Splunk Observability Cloud.",
        date: "2025-06-27",
        readTime: "2 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747437",
      },
      {
        title: "Splunk Observability Cloud's AI Assistant in Action Series: Explaining Metrics and Providing Feedback",
        description: "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this fourth post, we'll see how the AI Assistant can help us dig into unfamiliar metrics and provide real-time, contextual feedback so we can easily analyze our data and troubleshoot faster.",
        date: "2025-06-19",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747422",
      },
      {
        title: "Splunk Observability Cloud's AI Assistant in Action Series: Auditing Compliance and Cost",
        description: "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this third post, we'll see how the AI Assistant can help maintain organizational compliance and manage infrastructure costs.",
        date: "2025-06-12",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747028",
      },
      {
        title: "Splunk Observability Cloud’s AI Assistant in Action Series: Analyzing and Troubleshooting in Real-Time",
        description: "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this second post, we'll use the AI Assistant to perform detailed root cause analysis and analyze service performance and deployment impacts.",
        date: "2025-06-05",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/747021",
      },
      {
        title: "Splunk Observability Cloud’s AI Assistant in Action Series: Identifying Unknown Unknowns",
        description: "This series provides practical, real-time examples demonstrating how to use the Splunk AI Assistant effectively in Splunk Observability Cloud. In this first post, you'll learn how the AI Assistant can quickly identify unknown issues in your environment.",
        date: "2025-05-29",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Observability-Cloud-s-AI-Assistant-in-Action-Series/ba-p/746859",
      },
      {
        title: "Splunk AppDynamics with Cisco Secure Application",
        description: "In this walkthrough, we'll check out the awesome capabilities of Splunk AppDynamics with Cisco Secure Application and see how they can be used to secure your applications at runtime, every time.",
        date: "2025-03-06",
        readTime: "6 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-AppDynamics-with-Cisco-Secure-Application/ba-p/740854",
      },
      {
        title: "Exploring the OpenTelemetry Collector’s Kubernetes annotation-based discovery",
        description: "Lower configuration maintenance costs and future-proof Kubernetes observability with the OpenTelemetry Collector's new feature that declaratively configures the K8s observer and receiver creators for automatic workload discovery.",
        date: "2025-02-20",
        readTime: "2 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Exploring-the-OpenTelemetry-Collector-s-Kubernetes-annotation/ba-p/712144",
      },
      {
        title: "Incident Response: Reduce Incident Recurrence with Automated Ticket Creation",
        description: "Jump into the Don't Repeat Incident (DRI) culture with Splunk Observability Cloud webhooks and integrations.",
        date: "2025-01-30",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Incident-Response-Reduce-Incident-Recurrence-with-Automated/ba-p/709898",
      },
      {
        title: "Logs to Metrics",
        description: "The whats, whys, and hows of converting logs to metrics using the OpenTelemetry Collector.",
        date: "2025-01-23",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Logs-to-Metrics/ba-p/709129",
      },
      {
        title: "Easily Improve Agent Saturation with the Splunk Add-on for OpenTelemetry Collector",
        description: "An overview of agent saturation, how to measure it, and how to increase it using the Splunk Add-on for OpenTelemetry Collector.",
        date: "2025-01-16",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Easily-Improve-Agent-Saturation-with-the-Splunk-Add-on-for/ba-p/708452",
      },
      {
        title: "Detector Best Practices: Static Thresholds",
        description: "There's a time and a place for static thresholds. Let's explore when to use them, when not to, and what alternatives can help you build out a robust observability solution.",
        date: "2025-01-09",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Detector-Best-Practices-Static-Thresholds/ba-p/707081",
      },
      {
        title: "SignalFlow: What? Why? How?",
        description: "What's SignalFlow, why would you use it, and how do you use it? Read on to customize your monitoring game and up-level your Splunk Observability Cloud analytics.",
        date: "2024-12-12",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/SignalFlow-What-Why-How/ba-p/706421",
      },
      {
        title: "Observability protocols to know about",
        description: "Demystify observability protocols with our breakdown of some of the most popular.",
        date: "2024-12-05",
        readTime: "1 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Observability-protocols-to-know-about/ba-p/705739",
      },
      {
        title: "Monitoring Amazon Elastic Kubernetes Service (EKS)",
        description: "Learn how to integrate Amazon Elastic Kubernetes Service (EKS) with Splunk Observability Cloud to unify your observability solution, more easily detect incidents, and resolve them faster (without having to navigate between different observability platforms).",
        date: "2024-11-21",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Monitoring-Amazon-Elastic-Kubernetes-Service-EKS/ba-p/704876",
      },
      {
        title: "Alerting Best Practices: How to Create Good Detectors",
        description: "Detectors and alerts should improve system resiliency, aid in troubleshooting, and only wake people up in the middle of the night if there's an actionable emergency. Implement these alerting best practices to prevent detectors and the alerts they trigger from working against you.",
        date: "2024-11-14",
        readTime: "7 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Alerting-Best-Practices-How-to-Create-Good-Detectors/ba-p/704333",
      },
      {
        title: "Monitoring MariaDB and MySQL",
        description: "We've looked at configuring the OpenTelemetry Collector to receive and export PostgreSQL telemetry data, now let's look at how to do the same for MariaDB (and MySQL).",
        date: "2024-11-07",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Monitoring-MariaDB-and-MySQL/ba-p/703731",
      },
      {
        title: "How to Monitor Google Kubernetes Engine (GKE)",
        description: "Learn how to integrate Google Kubernetes Engine with Splunk Observability Cloud to gain a unified observability solution with visibility into all your application's resources – no matter where they live.",
        date: "2024-10-31",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/How-to-Monitor-Google-Kubernetes-Engine-GKE/ba-p/703186",
      },
      {
        title: "Best Practices for Managing Data Volume with the OpenTelemetry Collector",
        description: "Interested in improving the power of your metrics for better application reliability and performance? Want to reduce backend observability storage costs while doing it? Check out these best practices for managing metric data pipelines and minimizing metric data noise using OpenTelemetry processors.",
        date: "2024-10-24",
        readTime: "7 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Best-Practices-for-Managing-Data-Volume-with-the-OpenTelemetry/ba-p/702443",
      },
      {
        title: "Let’s Talk Terraform",
        description: "Interested in improving consistency across your observability platform? Want to increase development and incident resolution speed? Deploying your observability configurations via Terraform has a ton of benefits. Read on to see how Observability as Code can help!",
        date: "2024-09-26",
        readTime: "6 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Let-s-Talk-Terraform/ba-p/700024",
      },
      {
        title: "Monitoring Postgres with OpenTelemetry",
        description: "Which PostgreSQL metrics to collect, and why they matter for spotting slow queries, table scans, misconfigured indexes, and resource exhaustion.",
        date: "2024-09-12",
        readTime: "6 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Monitoring-Postgres-with-OpenTelemetry/ba-p/698699",
      },
      {
        title: "Building a Synthetic Monitoring Browser Test with the Google Chrome Recorder",
        description: "Building a Splunk Synthetic Monitoring Browser test with the Google Chrome Recorder, the simplest and most resilient way to capture flows like signup and checkout.",
        date: "2024-09-05",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Building-a-Synthetic-Monitoring-Browser-Test-with-the-Google/ba-p/698127",
      },
      {
        title: "Intro to Splunk Synthetic Monitoring",
        description: "An introduction to Synthetic Monitoring: simulating user traffic to catch frontend failures before customers do.",
        date: "2024-08-29",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Intro-to-Splunk-Synthetic-Monitoring/ba-p/697401",
      },
      {
        title: "Splunk Log Observer Connect",
        description: "How Log Observer Connect brings Splunk Platform logs into Splunk Observability Cloud, so you can pinpoint root causes alongside metrics and traces.",
        date: "2024-08-22",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Splunk-Log-Observer-Connect/ba-p/696528",
      },
      {
        title: "Kubernetes Horizontal Pod Autoscaling",
        description: "Scale Kubernetes workloads with Horizontal Pod Autoscaling and confirm it's working with the Kubernetes Navigator in Splunk Observability Cloud.",
        date: "2024-08-15",
        readTime: "5 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Kubernetes-Horizontal-Pod-Autoscaling/ba-p/695886",
      },
      {
        title: "OpenTelemetry Configuration & Common Problems",
        description: "A walk through the OpenTelemetry Collector's agent_config.yaml and the configuration problems you're most likely to hit.",
        date: "2024-08-08",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/OpenTelemetry-Configuration-amp-Common-Problems/ba-p/695322",
      },
      {
        title: "Integrating Kubernetes and Splunk Observability Cloud",
        description: "Connect a Kubernetes environment to Splunk Observability Cloud using the Splunk Distribution of the OpenTelemetry Collector.",
        date: "2024-08-01",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Integrating-Kubernetes-and-Splunk-Observability-Cloud/ba-p/694608",
      },
      {
        title: "Detect and Resolve Issues in a Kubernetes Environment",
        description: "Use Splunk Observability Cloud to make a Kubernetes environment more resilient and find issues faster.",
        date: "2024-07-25",
        readTime: "4 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Detect-and-Resolve-Issues-in-a-Kubernetes-Environment/ba-p/694350",
      },
      {
        title: "Common Failures in a Kubernetes Environment",
        description: "The failures Kubernetes environments run into most, as a first step toward anticipating, detecting, and resolving them.",
        date: "2024-07-25",
        readTime: "3 min read",
        tags: [],
        link: "https://community.splunk.com/t5/Community-Blog/Common-Failures-in-a-Kubernetes-Environment/ba-p/694338",
      },
    ],
    splunk: [
      {
        title: "Observability That Works: Understand System Failures and Drive Better Business Outcomes",
        description: "What observability is, how it helps teams understand failures, and how it connects to business outcomes. Co-written with Laiba Siddiqui.",
        date: "January 22, 2026",
        readTime: "Not available",
        tags: ["observability"],
        link: "https://www.splunk.com/en_us/blog/learn/observability.html"
      },       {
        title: "7 Strategic Benefits of Observability for Modern Enterprises",
        description: "The business case for observability, from faster incident response to better customer experience. Co-written with Austin Chia.",
        date: "August 15, 2025",
        readTime: "Not available",
        tags: ["observability"],
        link: "https://www.splunk.com/en_us/blog/learn/observability-benefits.html"
      },       {
        title: "The Complete Guide to CI/CD Pipeline Monitoring: Metrics, Tools, and Best Practices for Delivery Visibility",
        description: "Which CI/CD metrics to track, the tools that help, and practices for getting visibility into your delivery pipeline.",
        date: "July 18, 2025",
        readTime: "Not available",
        tags: ["ci/cd", "observability"],
        link: "https://www.splunk.com/en_us/blog/learn/monitoring-ci-cd.html"
      },       {
        title: "Observability as Code: Why You Should Use OaC",
        description: "How managing monitoring config in version control, for example with Terraform, keeps observability consistent, with tips for adopting it gradually.",
        date: "July 14, 2025",
        readTime: "Not available",
        tags: ["terraform", "observability as code"],
        link: "https://www.splunk.com/en_us/blog/learn/observability-as-code-oac.html"
      }, {
        title: "Database Monitoring: The Complete Guide",
        description: "In this comprehensive article, we'll look at the importance of database monitoring.",
        date: "April 23, 2025",
        readTime: "7 min read",
        tags: ["splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/database-monitoring.html"
      }, {
        title: "API Monitoring Explained: How To Monitor APIs Today",
        description: "An explainer on what API monitoring covers, which metrics matter, and how to monitor APIs today.",
        date: "March 26, 2025",
        readTime: "8 min read",
        tags: ["splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/api-monitoring.html"
      }, {
        title: "How Logging Works in Kubernetes: Challenges, Approaches, and Solutions for K8s Logging",
        description: "How logging works in Kubernetes, the common challenges, and the approaches teams use to collect and manage K8s logs.",
        date: "February 13, 2025",
        readTime: "5 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/kubernetes-logging.html"
      }, {
        title: "How To Monitor Kubernetes with Splunk Infrastructure Monitoring",
        description: "Deploy the Splunk OpenTelemetry Collector with Helm, then troubleshoot with Infrastructure Monitoring navigators, AutoDetect detectors, and APM.",
        date: "February 10, 2025",
        readTime: "6 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/observability/kubernetes-monitoring-splunk.html"
      }, {
        title: "Kubernetes Monitoring: The Ultimate Guide",
        description: "An overview of what to monitor in Kubernetes, why it's hard, and how to get started. Co-written with Laiba Siddiqui.",
        date: "January 31, 2025",
        readTime: "7 min read",
        tags: ["kubernetes", "k8s", "splunk observability cloud"],
        link: "https://www.splunk.com/en_us/blog/learn/kubernetes-monitoring.html"
      }],
    newRelic: [
      {
        title: "I Don't Need to Know This (Yet): Six Tips to Help New Engineers Navigate Unfamiliar Concepts",
        description: "As an early-career engineer, I sometimes feel overwhelmed drinking from the firehose of new information. After talking to one of my teammates on the Unified API team about how I was feeling, they shared a phrase with me, and it's been helping me keep my cool ever since: I'm not expected to know this yet.",
        date: "November 5, 2019",
        readTime: "6 min read",
        tags: ["EarlyCareer", "Development"],
        link: "https://web.archive.org/web/20201127185523/https://blog.newrelic.com/culture/early-career-engineer-tips/"
      },
      {
        title: "Meet Chaos Panda: How New Relic Does Chaos Engineering With the GraphQL API",
        description: "At New Relic, chaos engineering is used as a proactive strategy to improve system reliability. By carefully and deliberately injecting failures, teams can observe how systems respond to stress and prepare for real-world outages. This approach is not about causing chaos, but about thoughtful, controlled experimentation to strengthen resilience. Recently, New Relic's Unified API team applied this methodology to their GraphQL API, humorously nicknaming their internal tool “Chaos Panda”—a playful nod to Netflix's Chaos Monkey.",
        date: "March 25, 2019",
        readTime: "4 min read",
        tags: ["Testing", "TDD", "Architecture"],
        link: "https://web.archive.org/web/20210228224315/https://blog.newrelic.com/engineering/graphql-chaos-engineering/"
      },
    ]
  }

  // Newest first, whatever order the data is in.
  const newestFirst = (posts: BlogPost[]) =>
    [...posts].sort((a, b) => formatPostDate(b.date).iso.localeCompare(formatPostDate(a.date).iso))

  // Shown above the tabs as well as in its own tab.
  const featured = blogPostsByPlatform.splunk.find((post) => post.link.endsWith("/learn/kubernetes-monitoring.html"))
  const featuredDate = featured && formatPostDate(featured.date)

  const tabs = [
    { value: "splunkCommunity", label: "Splunk Community", posts: newestFirst(blogPostsByPlatform.splunkCommunity) },
    { value: "splunk", label: "Splunk", posts: newestFirst(blogPostsByPlatform.splunk) },
    { value: "newRelic", label: "New Relic", posts: newestFirst(blogPostsByPlatform.newRelic) },
  ]

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="Writing">
        68 hands-on articles and tutorials since 2019: OpenTelemetry, Kubernetes, AI agents, Observability as Code, and what new engineers need to know.
      </PageHeader>

      {featured && featuredDate && (
        <section aria-labelledby="featured" className="mb-10 rounded-2xl bg-muted/60 p-6 sm:p-8">
          <p className="text-sm font-medium text-muted-foreground">Featured article, Splunk blog</p>
          <h2 id="featured" className="mt-1 font-display text-2xl leading-tight font-semibold sm:text-3xl">{featured.title}</h2>
          <p className="mt-3 max-w-prose text-base leading-relaxed sm:text-lg sm:leading-relaxed">{featured.description}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            <time dateTime={featuredDate.iso}>{featuredDate.label}</time>, {featured.readTime}
          </p>
          <Button asChild className="mt-5">
            <ExternalLink href={featured.link}>
              <ExternalLinkIcon aria-hidden="true" />
              Read the guide
            </ExternalLink>
          </Button>
        </section>
      )}

      <Tabs defaultValue="splunkCommunity" className="w-full">
        <TabsList aria-label="Publication" className="h-auto w-full flex-wrap justify-start sm:w-fit">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="min-h-9 px-3">
              {tab.label}
              <span className="text-xs font-normal text-muted-foreground">{tab.posts.length}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value} className="mt-6">
            <ul className="grid gap-4 sm:gap-5">
              {tab.posts.map((post) => (
                <li key={post.link}>
                  <BlogPostCard post={post} />
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>

      <aside aria-labelledby="more-writing" className="mt-12 rounded-xl border bg-muted/40 p-6 sm:p-8">
        <h2 id="more-writing" className="font-display text-xl font-semibold">More writing</h2>
        <p className="mt-2 max-w-prose text-muted-foreground">
          I write about observability, developer experience, API documentation, and making complex technical concepts accessible to all audiences.
        </p>
        <Button variant="outline" className="mt-5" asChild>
          <ExternalLink href="https://community.splunk.com/t5/forums/recentpostspage/post-type/thread/user-id/269842">
            <ExternalLinkIcon aria-hidden="true" />
            All posts on the Splunk Community blog
          </ExternalLink>
        </Button>
      </aside>
    </div>
  )
}
