# Ritesh Sharma — DevOps Engineer Portfolio

A personal portfolio and technical blog presenting my DevOps work, infrastructure projects, skills, certifications and experience.

## Design

This site adapts the MIT-licensed **Container Yard Portfolio** by [QuanBlue](https://github.com/QuanBlue/portfolio). The maritime container-yard visual system, animated crane scene, container-based project presentation, typography and interaction patterns are retained and personalized with my professional information and project history. The original MIT license and attribution are preserved in [LICENSE](./LICENSE).

## About

I am a DevOps Engineer at Techybex Pvt. Ltd., supporting production and QA environments across four client projects and 28 servers. My work includes AWS infrastructure, Jenkins CI/CD, Docker, Prometheus/Grafana monitoring, incident response, backup and recovery, and cost optimization.

## Featured work

- [AWS WordPress — High Availability & Auto Scaling](https://github.com/sharmaritesh-01/aws-wordpress-HA-autoscaling)
- [AWS Self-Healing DevOps Platform](https://github.com/sharmaritesh-01/aws-self-healing-devops-platform)
- Infrastructure monitoring with Prometheus, Grafana, Loki and exporters
- Jenkins CI/CD pipeline automation
- Production Neo4j migration using Docker Compose

## Run locally

Requirements: Node.js 22 or later.

```bash
npm install
cp .env.example .env
npm run dev
```

## Validate and build

```bash
npx astro sync
npx tsc --noEmit
npm run test
npm run build
npm run preview
```

## Deployment

The GitHub Actions workflow builds and deploys to GitHub Pages. In repository Settings → Pages, select **GitHub Actions** as the deployment source. The site uses the project base path `/portfolio`.

## Resume

The PDF resume is available at [resume/Ritesh_Sharma_DevOps.pdf](./resume/Ritesh_Sharma_DevOps.pdf).

## Content management

The original admin/CMS implementation is retained. Supabase-backed login and publishing require your own Supabase project and the environment variables documented in `.env.example`. Do not commit secrets.

## License and attribution

The adapted source is distributed under the original MIT license. See [LICENSE](./LICENSE) for the full notice and copyright attribution to Nguyễn Thanh Quân.
