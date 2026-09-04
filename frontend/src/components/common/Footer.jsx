import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, Github, Twitter, Linkedin, CheckCircle2 } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Nexus<span className="text-brand-400">API</span>
              </span>
            </Link>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              The premier SaaS API Marketplace for modern developers. Discover verified APIs, test in real-time sandbox environments, and monetize software with sub-second execution.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              All API Gateways & Edge Nodes Operational
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Marketplace</h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/marketplace" className="hover:text-white transition-colors">Browse APIs</Link></li>
              <li><Link to="/marketplace?pricing=free" className="hover:text-white transition-colors">Free APIs</Link></li>
              <li><Link to="/marketplace?category=ai-machine-learning" className="hover:text-white transition-colors">AI & Vision</Link></li>
              <li><Link to="/marketplace?category=finance-banking" className="hover:text-white transition-colors">Finance & Crypto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Developers</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="http://localhost:5000/api-docs" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Swagger Documentation</a></li>
              <li><Link to="/register?role=provider" className="hover:text-white transition-colors">Publish an API</Link></li>
              <li><Link to="/consumer/playground" className="hover:text-white transition-colors">API Playground</Link></li>
              <li><Link to="/consumer/api-keys" className="hover:text-white transition-colors">API Key Vault</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="mailto:support@nexusapi.io" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} NexusAPI Marketplace Inc. Built with production-grade full stack architecture.</p>
          <div className="flex items-center gap-4">
            <span>Stripe Sandbox Active</span>
            <span>•</span>
            <span>JWT Role Authorization</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
