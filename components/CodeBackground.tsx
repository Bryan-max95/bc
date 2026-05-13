'use client';

import * as React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '@/context/ThemeContext';

const snippets = [
  'interface CloudConfig { region: "us-east-1"; }',
  'const deploy = async (infra) => { await infra.sync(); }',
  'def secure_endpoint(request): return encrypt(data)',
  'class SecurityVault: def __init__(self): self.keys = []',
  'type Architecture = "Serverless" | "Kubernetes"',
  'import boto3; client = boto3.client("s3")',
  'await db.collection("audit").add({ ts: Date.now() })',
  'npm install @bwp/security-core',
  'chmod +x ./deploy_production.sh',
  'docker-compose up --build -d',
];

export const CodeBackground = () => {
  const { theme } = useTheme();
  const isUltraDark = theme === 'ultra-dark';

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${isUltraDark ? 'opacity-[0.05]' : 'opacity-[0.03]'}`}>
      <div className="absolute inset-0 flex flex-wrap gap-12 p-10 justify-around">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              y: [0, 50],
            }}
            transition={{
              duration: 5 + (i % 10),
              repeat: Infinity,
              delay: (i % 5),
              ease: "linear"
            }}
            className={`text-[10px] font-mono transition-colors duration-1000 whitespace-nowrap ${isUltraDark ? 'text-cyan-400' : 'text-black'}`}
          >
            {snippets[i % snippets.length]}
          </motion.div>
        ))}
      </div>
    </div>
  );
};
