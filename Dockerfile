# Use node:22-alpine as the base image for both development and production stages
FROM hub.ugm.id/proxy/node:22-alpine AS builder

# Builder stage
# Install pnpm globally and add libc6-compat for Next.js compatibility on Alpine
RUN npm install -g pnpm && \
    apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies
COPY package.json ./
RUN pnpm install

# Set environment variable for build time
ENV NEXT_PUBLIC_BASE_PATH=/2025/porsenigama
ENV NEXT_PUBLIC_STRAPI_URL=https://pionir.ugm.ac.id/strapi

# Build application
COPY . .
RUN pnpm build

# Final production image
FROM hub.ugm.id/proxy/node:22-alpine AS runner
WORKDIR /app

# Additonal environment variables
ENV HOSTNAME="0.0.0.0"

# Run application without root user to enhance security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy necessary files from the builder stage (enough)
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Menggunakan user nextjs untuk menjalankan aplikasi
USER nextjs
EXPOSE 3000
CMD ["server.js"]
