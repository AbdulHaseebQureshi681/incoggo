// This file patches Node.js DNS to prefer IPv4 for Google services
// This fixes connectivity issues where IPv6 is tried first and times out

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const dns = await import('dns');
    
    // Force IPv4 for all DNS lookups
    dns.setDefaultResultOrder('ipv4first');
    
    console.log('[instrumentation] DNS configured to prefer IPv4');
  }
}
