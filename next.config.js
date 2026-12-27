const path = require('path')
const imageHosts = require('./utils/image-hosts.json')


module.exports = {
  sassOptions: {
    includePaths: [path.join(__dirname, 'styles')],
  },
  images: {
    // Shared with utils/image-source.js, which skips optimisation for other hosts.
    remotePatterns: imageHosts.map((hostname) => ({
      protocol: 'https',
      hostname,
      pathname: '**',
    })),
    // Uploads get a unique filename each time, so a resized copy never goes stale.
    minimumCacheTTL: 2678400,
  },
}