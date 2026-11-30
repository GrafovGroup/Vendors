declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    BUCKET?: R2Bucket;
    VENDORS_OPERATIONS_KEY?: string;
  }
}
