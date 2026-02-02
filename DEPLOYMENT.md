# Production Deployment Guide

This guide covers best practices for deploying this backend to production.

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database migrations run successfully
- [ ] JWT_SECRET is strong and unique
- [ ] AWS credentials are valid and secure
- [ ] Email service (Brevo) is configured
- [ ] CORS origins are set correctly
- [ ] All tests pass
- [ ] Code is linted and formatted
- [ ] No console.log() statements in production code
- [ ] Error handling is comprehensive

## Environment Variables

### Required for Production

```env
NODE_ENV=production
PORT=3000
JWT_SECRET=<use-a-strong-random-key>
JWT_EXPIRE=7d

DB_HOST=<production-db-host>
DB_PORT=5432
DB_NAME=backend_prod
DB_USER=<db-user>
DB_PASSWORD=<secure-db-password>
DB_SSL=true

AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=<production-key>
AWS_SECRET_ACCESS_KEY=<production-secret>
AWS_S3_BUCKET_NAME=<production-bucket>

BREVO_API_KEY=<production-key>
SENDER_NAME=Your App
SENDER_EMAIL=noreply@yourapp.com
CONTACT_EMAIL=support@yourapp.com

FRONTEND_URL=https://yourapp.com
```

### Generate Strong JWT Secret

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Deployment Platforms

### Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Set environment variables:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=<strong-key>
   # Set all other required variables
   ```
5. Add PostgreSQL addon:
   ```bash
   heroku addons:create heroku-postgresql:standard-0
   ```
6. Deploy:
   ```bash
   git push heroku main
   ```
7. Run migrations:
   ```bash
   heroku run npm run db:migrate
   ```

### AWS EC2

1. Launch Ubuntu 22.04 instance
2. Install Node.js 18+:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```
3. Install PostgreSQL client:
   ```bash
   sudo apt-get install postgresql-client
   ```
4. Clone repository:
   ```bash
   git clone <repo-url>
   cd backend-boilerplate-postgres
   ```
5. Install dependencies:
   ```bash
   npm ci --only=production
   ```
6. Create `.env` with production variables
7. Run migrations:
   ```bash
   npm run db:migrate
   ```
8. Start with PM2:
   ```bash
   npm install -g pm2
   pm2 start index.js --name "backend-api"
   pm2 startup
   pm2 save
   ```

### Docker & AWS ECS

1. Create Dockerfile (provided in main README)
2. Build image:
   ```bash
   docker build -t your-app:latest .
   ```
3. Push to ECR:
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account-id>.dkr.ecr.us-east-1.amazonaws.com
   docker tag your-app:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/your-app:latest
   docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/your-app:latest
   ```
4. Create ECS task definition with environment variables
5. Deploy service

### DigitalOcean App Platform

1. Connect GitHub repository
2. Set build command: `npm ci`
3. Set run command: `npm start`
4. Add environment variables in App Platform UI
5. Deploy

## SSL/HTTPS Configuration

### Using Nginx as Reverse Proxy

1. Install Nginx:
   ```bash
   sudo apt-get install nginx
   ```

2. Create config at `/etc/nginx/sites-available/backend`:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

3. Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/backend /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

4. Set up SSL with Let's Encrypt:
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

## Database Backups

### PostgreSQL Backup Script

Create `backup.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/backups"
DB_NAME="backend_prod"
DATE=$(date +%Y%m%d_%H%M%S)

pg_dump -h $DB_HOST -U $DB_USER $DB_NAME > $BACKUP_DIR/backup_$DATE.sql

# Keep only last 7 days of backups
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete
```

Schedule with cron:
```bash
0 2 * * * /path/to/backup.sh  # Daily at 2 AM
```

## Monitoring & Logging

### Application Monitoring

Install PM2 Plus for monitoring:

```bash
pm2 install pm2-auto-pull
pm2 install pm2-logrotate
```

### Log Rotation

Configure Morgan to rotate logs:

```javascript
// In app.js
import rfs from 'rotating-file-stream';

const accessLogStream = rfs.createStream('access.log', {
  interval: '1d',
  path: './logs'
});

app.use(morgan('combined', { stream: accessLogStream }));
```

## Performance Optimization

1. **Enable gzip compression:**
   ```javascript
   import compression from 'compression';
   app.use(compression());
   ```

2. **Set up caching:**
   ```javascript
   app.set('view cache', true);
   ```

3. **Use connection pooling** (already configured in Sequelize)

4. **Optimize database queries:**
   - Add indexes for frequently queried fields
   - Use pagination for list endpoints
   - Avoid N+1 queries

## Security in Production

1. **Update security headers:**
   ```javascript
   import helmet from 'helmet';
   app.use(helmet());
   ```

2. **Rate limiting:**
   ```javascript
   import rateLimit from 'express-rate-limit';
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   });
   app.use('/api/', limiter);
   ```

3. **Input validation:** Already implemented with Joi

4. **CORS security:** Set specific origins in production
   ```javascript
   app.use(cors({
     origin: process.env.FRONTEND_URL
   }));
   ```

5. **Database credentials:** Never commit to repository, use environment variables

6. **API keys rotation:** Rotate regularly

## Monitoring & Alerting

Set up monitoring for:
- Server uptime
- Database connection health
- Error rates
- Response times
- Memory usage
- CPU usage

Tools:
- PM2 Plus
- New Relic
- DataDog
- Sentry (error tracking)

## Troubleshooting Production Issues

### High Memory Usage
- Check for memory leaks in application
- Increase Node.js heap size if needed
- Enable Node.js garbage collection logging

### Database Connection Timeout
- Check database server status
- Verify network connectivity
- Review connection pool settings
- Check database load

### JWT Token Issues
- Ensure JWT_SECRET is consistent across instances
- Verify token expiration settings
- Check client-side token handling

## Rollback Strategy

1. Keep previous version tagged
2. Use blue-green deployment for zero downtime
3. Have database migration rollback plan
4. Test rollback procedures

## Post-Deployment

1. Verify all endpoints are accessible
2. Test authentication flow
3. Check database connectivity
4. Review logs for errors
5. Monitor for 24 hours
6. Set up alerts and notifications
