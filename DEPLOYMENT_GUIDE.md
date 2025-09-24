# WandaExchange Blog - Deployment Guide

## ⚠️ Important Note
**Vercel is NOT suitable for Strapi backend applications.** Vercel is designed for frontend frameworks only. Use the hosting options below for your Strapi CMS.

## 🚀 Hosting Recommendations & Costs

### **Recommended Hosting Options:**

#### 1. **Railway** (Recommended) - $5-10/month
- ✅ **Easiest deployment** - Just connect GitHub repo
- ✅ **Built-in PostgreSQL database**
- ✅ **Automatic deployments** from Git pushes
- ✅ **Perfect for Strapi** applications
- ✅ **Free tier available** for testing
- ✅ **Docker support** included

#### 2. **Render** - Free tier available
- ✅ **Free tier** with PostgreSQL database
- ✅ **Simple GitHub deployment**
- ✅ **Automatic SSL certificates**
- ✅ **Good for small projects**
- ✅ **Docker support**

#### 3. **DigitalOcean App Platform** - $12-25/month
- ✅ **More control** over configuration
- ✅ **Managed database** available
- ✅ **Custom domains**
- ✅ **Better performance**
- ✅ **Scaling options**

#### 4. **Heroku** - $7-25/month
- ✅ **Well-documented** for Strapi
- ✅ **Many add-ons** available
- ✅ **Reliable hosting**
- ✅ **PostgreSQL add-on**

### **Cost Breakdown:**
- **Railway**: $5-10/month - Best value for money ⭐
- **Render**: Free tier available - Best for testing
- **DigitalOcean**: $12-25/month - Best for control
- **Heroku**: $7-25/month - Most reliable

**Image storage is included in all options.**

## 🛠 Deployment Steps

### **Option 1: Railway Deployment (Recommended)**

1. **Prepare your repository:**
   ```bash
   git add .
   git commit -m "Ready for Railway deployment"
   git push origin main
   ```

2. **Connect GitHub:**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub
   - Click "Deploy from GitHub repo"
   - Select your `wanda-blog-strapi` repository

3. **Add PostgreSQL Database:**
   - In Railway dashboard, click "+ New"
   - Select "Database" → "PostgreSQL"
   - Railway will automatically link it to your app

4. **Set Environment Variables:**
   - Go to your service settings
   - Add these environment variables:
   ```env
   NODE_ENV=production
   HOST=0.0.0.0
   PORT=1337
   DATABASE_CLIENT=postgres
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   APP_KEYS=your_app_keys_here
   API_TOKEN_SALT=your_api_token_salt_here
   ADMIN_JWT_SECRET=your_admin_jwt_secret_here
   JWT_SECRET=your_jwt_secret_here
   TRANSFER_TOKEN_SALT=your_transfer_token_salt_here
   ```

5. **Deploy:**
   - Railway will automatically build and deploy
   - Your API will be available at `https://your-app.railway.app/api`
   - Admin panel at `https://your-app.railway.app/admin`

### **Option 2: Render Deployment**

1. **Prepare your repository:**
   ```bash
   git add .
   git commit -m "Ready for Render deployment"
   git push origin main
   ```

2. **Connect GitHub:**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

3. **Configure Service:**
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Environment**: Node
   - **Plan**: Free (or paid for production)

4. **Add PostgreSQL Database:**
   - Click "New +" → "PostgreSQL"
   - Choose free tier
   - Copy the database URL

5. **Set Environment Variables:**
   ```env
   NODE_ENV=production
   HOST=0.0.0.0
   PORT=10000
   DATABASE_CLIENT=postgres
   DATABASE_URL=your_render_postgres_url
   APP_KEYS=your_app_keys_here
   API_TOKEN_SALT=your_api_token_salt_here
   ADMIN_JWT_SECRET=your_admin_jwt_secret_here
   JWT_SECRET=your_jwt_secret_here
   TRANSFER_TOKEN_SALT=your_transfer_token_salt_here
   ```

6. **Deploy:**
   - Render will automatically deploy
   - Your API will be available at `https://your-app.onrender.com/api`
   - Admin panel at `https://your-app.onrender.com/admin`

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
