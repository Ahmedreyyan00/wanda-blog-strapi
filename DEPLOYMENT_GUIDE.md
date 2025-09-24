# WandaExchange Blog - Deployment Guide

## 🚀 Hosting Recommendations & Costs

### **Recommended Hosting Options:**

#### 1. **Vercel** (Recommended) - $20/month
- ✅ **Easiest deployment** - Just connect GitHub repo
- ✅ **Automatic deployments** from Git pushes
- ✅ **Built-in database** options
- ✅ **Global CDN** for fast loading
- ✅ **Image optimization** included
- ✅ **Free tier available** for testing

#### 2. **Railway** - $5-10/month
- ✅ **Simple setup** with database included
- ✅ **GitHub integration**
- ✅ **Automatic deployments**
- ✅ **PostgreSQL database** included
- ✅ **Cost-effective**

#### 3. **DigitalOcean App Platform** - $12-25/month
- ✅ **More control** over configuration
- ✅ **Managed database** available
- ✅ **Custom domains**
- ✅ **Scaling options**

### **Cost Breakdown:**
- **Vercel**: $20/month (Pro plan) - Best for ease of use
- **Railway**: $5-10/month - Best value for money
- **DigitalOcean**: $12-25/month - Best for control

**Image storage is included in all options.**

## 🛠 Deployment Steps

### **Option 1: Vercel Deployment**

1. **Prepare your repository:**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Configure environment variables (see below)

3. **Set Environment Variables in Vercel:**
   ```env
   DATABASE_CLIENT=postgres
   DATABASE_URL=your_postgres_connection_string
   APP_KEYS=your_app_keys_here
   API_TOKEN_SALT=your_api_token_salt_here
   ADMIN_JWT_SECRET=your_admin_jwt_secret_here
   JWT_SECRET=your_jwt_secret_here
   TRANSFER_TOKEN_SALT=your_transfer_token_salt_here
   ```

4. **Deploy:**
   - Vercel will automatically build and deploy
   - Your API will be available at `https://your-app.vercel.app/api`

### **Option 2: Railway Deployment**

1. **Connect GitHub:**
   - Go to [railway.app](https://railway.app)
   - Connect your GitHub repository
   - Railway will detect it's a Strapi app

2. **Add PostgreSQL Database:**
   - In Railway dashboard, add PostgreSQL service
   - Railway will provide connection string

3. **Set Environment Variables:**
   ```env
   DATABASE_CLIENT=postgres
   DATABASE_URL=your_railway_postgres_url
   APP_KEYS=your_app_keys_here
   API_TOKEN_SALT=your_api_token_salt_here
   ADMIN_JWT_SECRET=your_admin_jwt_secret_here
   JWT_SECRET=your_jwt_secret_here
   TRANSFER_TOKEN_SALT=your_transfer_token_salt_here
   ```

4. **Deploy:**
   - Railway will automatically deploy
   - Your API will be available at `https://your-app.railway.app/api`

## 🔧 Environment Variables

### **Required for Production:**
```env
# Database
DATABASE_CLIENT=postgres
DATABASE_URL=postgresql://username:password@host:port/database

# Strapi Secrets (Generate strong random strings)
APP_KEYS=key1,key2,key3,key4
API_TOKEN_SALT=your_api_token_salt_here
ADMIN_JWT_SECRET=your_admin_jwt_secret_here
JWT_SECRET=your_jwt_secret_here
TRANSFER_TOKEN_SALT=your_transfer_token_salt_here

# Server
HOST=0.0.0.0
PORT=1337
NODE_ENV=production
```

### **Optional:**
```env
# Image Storage (choose one option)

# Option 1: Local Storage (Default - Free)
UPLOAD_PROVIDER=local

# Option 2: Cloudinary (Recommended for Production)
UPLOAD_PROVIDER=cloudinary
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_KEY=your_cloudinary_key
CLOUDINARY_SECRET=your_cloudinary_secret

# Option 3: AWS S3
UPLOAD_PROVIDER=aws
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_ACCESS_SECRET=your_aws_secret_key
AWS_REGION=us-east-1
AWS_BUCKET=your_bucket_name

# Option 4: DigitalOcean Spaces
UPLOAD_PROVIDER=digitalocean
DO_SPACE_ACCESS_KEY=your_do_access_key
DO_SPACE_SECRET_KEY=your_do_secret_key
DO_SPACE_REGION=nyc3
DO_SPACE_BUCKET=your_bucket_name
DO_SPACE_ENDPOINT=https://nyc3.digitaloceanspaces.com

# Custom Domain
STRAPI_ADMIN_BACKEND_URL=https://yourdomain.com
```

## 📋 Pre-Deployment Checklist

- [ ] ✅ All API endpoints tested locally
- [ ] ✅ Content types configured
- [ ] ✅ Admin user created
- [ ] ✅ Sample content added
- [ ] ✅ Environment variables prepared
- [ ] ✅ CORS configured for frontend domain
- [ ] ✅ Database connection tested

## 🔄 Post-Deployment Steps

1. **Access Admin Panel:**
   - Go to `https://your-app.vercel.app/admin`
   - Create your admin account
   - Configure settings

2. **Test API Endpoints:**
   ```bash
   # Test articles endpoint
   curl https://your-app.vercel.app/api/articles
   
   # Test tags endpoint
   curl https://your-app.vercel.app/api/tags
   ```

3. **Update Frontend Configuration:**
   - Update API base URL in your Vue.js app
   - Test all integrations

## 🛡 Security Considerations

- ✅ **Rate limiting** configured (100 requests/minute)
- ✅ **CORS** properly configured
- ✅ **Input validation** on all endpoints
- ✅ **SQL injection** protection
- ✅ **XSS protection** enabled

## 📊 Monitoring & Maintenance

### **What's Included:**
- ✅ **Initial setup** and configuration
- ✅ **API documentation** for your developer
- ✅ **Frontend integration** guide
- ✅ **Deployment assistance**
- ✅ **30 days post-launch** support

### **Additional Support Available:**
- **Bug fixes** and updates: $50/hour
- **Feature additions**: $75/hour
- **Performance optimization**: $100/hour
- **Emergency support**: $150/hour

## 🆘 Troubleshooting

### **Common Issues:**

1. **Database Connection Error:**
   - Check DATABASE_URL format
   - Verify database credentials
   - Ensure database is accessible

2. **CORS Issues:**
   - Update CORS configuration in `config/middlewares.ts`
   - Add your frontend domain to allowed origins

3. **Image Upload Issues:**
   - Check file size limits
   - Verify upload permissions
   - Test with different image formats

## 📞 Support

For deployment support:
- **Email**: support@wandaexchange.com
- **Response time**: 24-48 hours
- **Emergency support**: Available at additional cost

## 🎯 Next Steps After Deployment

1. **Create admin account** in the admin panel
2. **Add sample content** (articles and tags)
3. **Test all API endpoints**
4. **Configure your frontend** with the new API URL
5. **Set up monitoring** (optional)
6. **Plan content strategy**

Your Strapi blog API is now ready for production use!
