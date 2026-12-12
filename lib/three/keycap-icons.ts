export type KeycapIconId =
  | 'nmap'
  | 'burp'
  | 'wireshark'
  | 'metasploit'
  | 'nessus'
  | 'hashcat'
  | 'john'
  | 'hydra'
  | 'gobuster'
  | 'shodan'
  | 'spiderfoot'
  | 'cyberchef'
  | 'tryhackme'
  | 'portswigger'
  | 'dvwa'
  | 'soc'
  | 'owasp'
  | 'sqli'
  | 'webapp'
  | 'vapt'
  | 'logs'
  | 'linux'
  | 'privesc'
  | 'xor'
  | 'dorking'
  | 'darkweb'
  | 'http'
  | 'idor'
  | 'xss'
  | 'patch'
  | 'cloudwatch'
  | 'cloudtrail'
  | 'awsconfig'
  | 'docker'
  | 'windows'
  | 'network'
  | 'bash'
  | 'git'
  | 'github'
  | 'cloudflare'
  | 'vercel'
  | 'ssh'
  | 'iam'
  | 'siem'
  | 'python'
  | 'typescript'
  | 'javascript'
  | 'nextjs'
  | 'react'
  | 'htmlcss'
  | 'php'
  | 'cpp'
  | 'assembly'
  | 'sql'
  | 'debug'
  | 'prototype'
  | 'ship'
  | 'deloitte'
  | 'mastercard'
  | 'eccouncil'
  | 'shield-check'
  | 'cad'
  | 'support'
  | 'remote'
  | 'bilingual'
  | 'zooniverse'
  | 'camera'
  | 'graduation'
  | 'cable'
  | 'lab-flag'
  | 'spacebar'
  | 'rocket'
  | 'journal'
  | 'ballot'
  | 'bus'
  | 'pin'
  | 'lock';

/**
 * Draws crisp, recognizable, domain-authentic vector icons onto a 2D canvas
 * centered at (cx, cy) with bounding radius `r` (typically ~76px on a 384x384 keycap face).
 * Every icon is drawn with deliberate stroke weight and filled silhouette clarity
 * so it remains unmistakable on a 3D glossy mechanical keycap from every camera angle.
 */
export function drawKeycapVectorIcon(
  ctx: CanvasRenderingContext2D,
  iconId: KeycapIconId,
  cx: number,
  cy: number,
  r: number,
  fg: string,
  accent: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = fg;
  ctx.fillStyle = fg;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const sw = Math.max(5, r * 0.13);
  ctx.lineWidth = sw;

  switch (iconId) {
    case 'nmap': {
      // Iconic Nmap scanning eye + concentric radar rings
      ctx.beginPath();
      ctx.moveTo(-r * 0.92, 0);
      ctx.quadraticCurveTo(0, -r * 0.78, r * 0.92, 0);
      ctx.quadraticCurveTo(0, r * 0.78, -r * 0.92, 0);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
      ctx.fill();

      // Radar crosshair ticks
      ctx.lineWidth = sw * 0.7;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.62);
      ctx.lineTo(0, -r * 0.42);
      ctx.moveTo(0, r * 0.42);
      ctx.lineTo(0, r * 0.62);
      ctx.stroke();
      break;
    }

    case 'burp':
    case 'portswigger': {
      // Iconic Burp Suite / PortSwigger interlocking proxy arrow chevron
      ctx.lineWidth = sw * 1.25;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.88);
      ctx.lineTo(0, -r * 0.25);
      ctx.lineTo(-r * 0.56, r * 0.18);
      ctx.lineTo(0, r * 0.18);
      ctx.moveTo(0, r * 0.88);
      ctx.lineTo(0, r * 0.25);
      ctx.lineTo(r * 0.56, -r * 0.18);
      ctx.lineTo(0, -r * 0.18);
      ctx.stroke();
      break;
    }

    case 'wireshark': {
      // Iconic Wireshark swept dorsal shark fin above packet wave
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, r * 0.48);
      ctx.lineTo(-r * 0.48, r * 0.48);
      ctx.quadraticCurveTo(-r * 0.28, -r * 0.55, r * 0.42, -r * 0.78);
      ctx.quadraticCurveTo(r * 0.14, -r * 0.08, r * 0.48, r * 0.48);
      ctx.lineTo(r * 0.85, r * 0.48);
      ctx.stroke();

      // Subtle packet wave baseline
      ctx.lineWidth = sw * 0.78;
      ctx.beginPath();
      ctx.moveTo(-r * 0.78, r * 0.72);
      ctx.quadraticCurveTo(-r * 0.35, r * 0.54, 0, r * 0.72);
      ctx.quadraticCurveTo(r * 0.35, r * 0.9, r * 0.78, r * 0.72);
      ctx.stroke();
      break;
    }

    case 'metasploit': {
      // Iconic Metasploit shield with bold angular M
      drawShieldPath(ctx, r * 0.88);
      ctx.stroke();

      ctx.lineWidth = sw * 1.05;
      ctx.beginPath();
      ctx.moveTo(-r * 0.42, r * 0.34);
      ctx.lineTo(-r * 0.42, -r * 0.3);
      ctx.lineTo(0, r * 0.08);
      ctx.lineTo(r * 0.42, -r * 0.3);
      ctx.lineTo(r * 0.42, r * 0.34);
      ctx.stroke();
      break;
    }

    case 'nessus': {
      // Nessus concentric vulnerability radar + check
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = sw * 0.8;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.46, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = sw * 1.1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.24, r * 0.04);
      ctx.lineTo(-r * 0.04, r * 0.24);
      ctx.lineTo(r * 0.32, -r * 0.22);
      ctx.stroke();
      break;
    }

    case 'hashcat': {
      // Iconic Hashcat # grid + sharp cat ears
      ctx.lineWidth = sw * 1.05;
      ctx.beginPath();
      ctx.moveTo(-r * 0.34, -r * 0.65);
      ctx.lineTo(-r * 0.5, r * 0.65);
      ctx.moveTo(r * 0.42, -r * 0.65);
      ctx.lineTo(r * 0.26, r * 0.65);
      ctx.moveTo(-r * 0.72, -r * 0.22);
      ctx.lineTo(r * 0.76, -r * 0.22);
      ctx.moveTo(-r * 0.78, r * 0.26);
      ctx.lineTo(r * 0.7, r * 0.26);
      ctx.stroke();
      // Cat ear notches at top
      ctx.beginPath();
      ctx.moveTo(-r * 0.68, -r * 0.52);
      ctx.lineTo(-r * 0.48, -r * 0.85);
      ctx.lineTo(-r * 0.26, -r * 0.52);
      ctx.moveTo(r * 0.26, -r * 0.52);
      ctx.lineTo(r * 0.48, -r * 0.85);
      ctx.lineTo(r * 0.68, -r * 0.52);
      ctx.stroke();
      break;
    }

    case 'john': {
      // Skeleton key + serrated bits
      ctx.beginPath();
      ctx.arc(-r * 0.42, 0, r * 0.36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.06, 0);
      ctx.lineTo(r * 0.82, 0);
      ctx.moveTo(r * 0.46, 0);
      ctx.lineTo(r * 0.46, r * 0.34);
      ctx.moveTo(r * 0.74, 0);
      ctx.lineTo(r * 0.74, r * 0.4);
      ctx.stroke();
      break;
    }

    case 'hydra': {
      // Triple-fork brute-force trident / hydra heads
      ctx.beginPath();
      ctx.moveTo(0, r * 0.78);
      ctx.lineTo(0, -r * 0.7);
      ctx.moveTo(0, r * 0.16);
      ctx.quadraticCurveTo(-r * 0.58, r * 0.06, -r * 0.62, -r * 0.55);
      ctx.moveTo(0, r * 0.16);
      ctx.quadraticCurveTo(r * 0.58, r * 0.06, r * 0.62, -r * 0.55);
      ctx.stroke();
      // 3 arrow heads
      const tips: [number, number][] = [
        [0, -r * 0.74],
        [-r * 0.62, -r * 0.58],
        [r * 0.62, -r * 0.58],
      ];
      tips.forEach(([tx, ty]) => {
        ctx.beginPath();
        ctx.arc(tx, ty, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }

    case 'gobuster': {
      // Folder directory + magnifying scanner
      ctx.beginPath();
      ctx.moveTo(-r * 0.78, -r * 0.48);
      ctx.lineTo(-r * 0.2, -r * 0.48);
      ctx.lineTo(-r * 0.02, -r * 0.26);
      ctx.lineTo(r * 0.72, -r * 0.26);
      ctx.lineTo(r * 0.72, r * 0.56);
      ctx.lineTo(-r * 0.78, r * 0.56);
      ctx.closePath();
      ctx.stroke();
      // Magnifier dot inside
      ctx.beginPath();
      ctx.arc(r * 0.1, r * 0.14, r * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.28, r * 0.32);
      ctx.lineTo(r * 0.48, r * 0.52);
      ctx.stroke();
      break;
    }

    case 'shodan': {
      // Shodan world-wide search globe + central reticle
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.76, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = sw * 0.75;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.36, r * 0.76, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.76, 0);
      ctx.lineTo(r * 0.76, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'spiderfoot': {
      // OSINT spider body + 8 crisp articulated legs
      ctx.beginPath();
      ctx.arc(0, -r * 0.25, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, r * 0.26, r * 0.3, r * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = sw * 0.8;
      const ys = [-0.26, -0.02, 0.22, 0.44];
      ys.forEach((yNorm, idx) => {
        const y = r * yNorm;
        const spread = r * (0.68 + (idx === 1 || idx === 2 ? 0.16 : 0));
        const tipY = y + (idx < 2 ? -r * 0.24 : r * 0.26);
        ctx.beginPath();
        ctx.moveTo(-r * 0.2, y);
        ctx.lineTo(-spread * 0.65, y - r * 0.08);
        ctx.lineTo(-spread, tipY);
        ctx.moveTo(r * 0.2, y);
        ctx.lineTo(spread * 0.65, y - r * 0.08);
        ctx.lineTo(spread, tipY);
        ctx.stroke();
      });
      break;
    }

    case 'cyberchef': {
      // CyberChef iconic chef hat + hex bar
      ctx.beginPath();
      ctx.arc(-r * 0.38, -r * 0.2, r * 0.32, Math.PI * 0.6, Math.PI * 1.9);
      ctx.arc(0, -r * 0.42, r * 0.36, Math.PI * 1.05, Math.PI * 1.95);
      ctx.arc(r * 0.38, -r * 0.2, r * 0.32, Math.PI * 1.1, Math.PI * 0.4);
      ctx.lineTo(r * 0.48, r * 0.56);
      ctx.lineTo(-r * 0.48, r * 0.56);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, r * 0.26);
      ctx.lineTo(r * 0.48, r * 0.26);
      ctx.stroke();
      break;
    }

    case 'tryhackme': {
      // Iconic TryHackMe cloud + terminal prompt inside
      drawCloudPath(ctx, r * 0.92);
      ctx.stroke();
      ctx.lineWidth = sw * 0.9;
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, -r * 0.06);
      ctx.lineTo(-r * 0.08, r * 0.14);
      ctx.lineTo(-r * 0.3, r * 0.34);
      ctx.moveTo(r * 0.06, r * 0.34);
      ctx.lineTo(r * 0.36, r * 0.34);
      ctx.stroke();
      break;
    }

    case 'dvwa': {
      // Broken/tested shield + bug antennae
      drawShieldPath(ctx, r * 0.82);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(-r * 0.18, r * 0.04);
      ctx.lineTo(r * 0.16, r * 0.04);
      ctx.lineTo(-r * 0.04, r * 0.56);
      ctx.stroke();
      break;
    }

    case 'soc':
    case 'siem': {
      // SOC monitor + live pulse radar wave
      ctx.strokeRect(-r * 0.82, -r * 0.58, r * 1.64, r * 1.08);
      ctx.beginPath();
      ctx.moveTo(-r * 0.56, 0);
      ctx.lineTo(-r * 0.26, 0);
      ctx.lineTo(-r * 0.1, -r * 0.32);
      ctx.lineTo(r * 0.12, r * 0.28);
      ctx.lineTo(r * 0.28, 0);
      ctx.lineTo(r * 0.56, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.32, r * 0.72);
      ctx.lineTo(r * 0.32, r * 0.72);
      ctx.stroke();
      break;
    }

    case 'owasp': {
      // OWASP shield with crisp '10' emblem
      drawShieldPath(ctx, r * 0.88);
      ctx.stroke();
      ctx.font = `900 ${Math.round(r * 0.84)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('10', 0, r * 0.05);
      break;
    }

    case 'sqli': {
      // Database cylinder + injection lightning strike
      drawDatabasePath(ctx, r * 0.78);
      ctx.beginPath();
      ctx.moveTo(r * 0.55, -r * 0.75);
      ctx.lineTo(r * 0.1, -r * 0.08);
      ctx.lineTo(r * 0.42, -r * 0.08);
      ctx.lineTo(0, r * 0.65);
      ctx.stroke();
      break;
    }

    case 'sql': {
      drawDatabasePath(ctx, r * 0.8);
      break;
    }

    case 'webapp':
    case 'http': {
      // Browser window + padlock
      ctx.strokeRect(-r * 0.8, -r * 0.62, r * 1.6, r * 1.24);
      ctx.beginPath();
      ctx.moveTo(-r * 0.8, -r * 0.26);
      ctx.lineTo(r * 0.8, -r * 0.26);
      ctx.stroke();
      // Mini padlock centered inside window
      ctx.beginPath();
      ctx.arc(0, r * 0.08, r * 0.18, Math.PI, 0);
      ctx.stroke();
      ctx.fillRect(-r * 0.24, r * 0.08, r * 0.48, r * 0.34);
      break;
    }

    case 'vapt':
    case 'shield-check': {
      drawShieldPath(ctx, r * 0.86);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, r * 0.02);
      ctx.lineTo(-r * 0.06, r * 0.28);
      ctx.lineTo(r * 0.36, -r * 0.24);
      ctx.stroke();
      break;
    }

    case 'logs': {
      // Terminal log stack + highlighted indicator
      const rows = [-0.46, -0.14, 0.18, 0.5];
      rows.forEach((yn, i) => {
        ctx.beginPath();
        ctx.arc(-r * 0.64, r * yn, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-r * 0.38, r * yn);
        ctx.lineTo(r * (i === 1 ? 0.74 : i === 3 ? 0.46 : 0.62), r * yn);
        ctx.stroke();
      });
      break;
    }

    case 'linux': {
      // Iconic Tux Linux penguin silhouette
      ctx.beginPath();
      ctx.ellipse(0, r * 0.14, r * 0.54, r * 0.64, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -r * 0.44, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      // White/accent belly & eyes cutout
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.ellipse(0, r * 0.22, r * 0.32, r * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-r * 0.13, -r * 0.48, r * 0.08, 0, Math.PI * 2);
      ctx.arc(r * 0.13, -r * 0.48, r * 0.08, 0, Math.PI * 2);
      ctx.fill();
      // Beak
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(-r * 0.14, -r * 0.34);
      ctx.lineTo(r * 0.14, -r * 0.34);
      ctx.lineTo(0, -r * 0.18);
      ctx.closePath();
      ctx.fill();
      // Feet
      ctx.lineWidth = sw * 1.1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.46, r * 0.76);
      ctx.lineTo(-r * 0.12, r * 0.76);
      ctx.moveTo(r * 0.12, r * 0.76);
      ctx.lineTo(r * 0.46, r * 0.76);
      ctx.stroke();
      break;
    }

    case 'privesc': {
      // Double upward escalation chevrons + root crown
      ctx.lineWidth = sw * 1.15;
      ctx.beginPath();
      ctx.moveTo(-r * 0.56, r * 0.52);
      ctx.lineTo(0, -r * 0.04);
      ctx.lineTo(r * 0.56, r * 0.52);
      ctx.moveTo(-r * 0.56, r * 0.02);
      ctx.lineTo(0, -r * 0.54);
      ctx.lineTo(r * 0.56, r * 0.02);
      ctx.stroke();
      ctx.fillRect(-r * 0.46, r * 0.66, r * 0.92, sw * 1.05);
      break;
    }

    case 'xor': {
      // Iconic XOR circle-plus symbol ⊕
      ctx.lineWidth = sw * 1.15;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, 0);
      ctx.lineTo(r * 0.72, 0);
      ctx.moveTo(0, -r * 0.72);
      ctx.lineTo(0, r * 0.72);
      ctx.stroke();
      break;
    }

    case 'dorking': {
      // Search magnifying glass + operator brackets
      ctx.beginPath();
      ctx.arc(-r * 0.12, -r * 0.12, r * 0.52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = sw * 1.3;
      ctx.beginPath();
      ctx.moveTo(r * 0.28, r * 0.28);
      ctx.lineTo(r * 0.74, r * 0.74);
      ctx.stroke();
      break;
    }

    case 'darkweb': {
      // Iconic Tor-style concentric onion rings
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.44, -Math.PI * 0.25, Math.PI * 1.25);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      // Onion sprout top
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.6);
      ctx.lineTo(0, -r * 0.85);
      ctx.moveTo(-r * 0.22, -r * 0.72);
      ctx.lineTo(0, -r * 0.56);
      ctx.lineTo(r * 0.22, -r * 0.72);
      ctx.stroke();
      break;
    }

    case 'idor': {
      // Swapped user ID arrows
      ctx.beginPath();
      ctx.arc(-r * 0.44, -r * 0.24, r * 0.22, 0, Math.PI * 2);
      ctx.arc(r * 0.44, -r * 0.24, r * 0.22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.62, r * 0.44);
      ctx.lineTo(r * 0.62, r * 0.44);
      ctx.lineTo(r * 0.36, r * 0.22);
      ctx.moveTo(r * 0.62, r * 0.44);
      ctx.lineTo(r * 0.36, r * 0.66);
      ctx.stroke();
      break;
    }

    case 'xss': {
      // Code chevrons </>
      ctx.lineWidth = sw * 1.1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.42, -r * 0.42);
      ctx.lineTo(-r * 0.84, 0);
      ctx.lineTo(-r * 0.42, r * 0.42);
      ctx.moveTo(r * 0.42, -r * 0.42);
      ctx.lineTo(r * 0.84, 0);
      ctx.lineTo(r * 0.42, r * 0.42);
      ctx.moveTo(r * 0.16, -r * 0.56);
      ctx.lineTo(-r * 0.16, r * 0.56);
      ctx.stroke();
      break;
    }

    case 'patch': {
      // Wrench + hex bolt
      ctx.lineWidth = sw * 1.2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.58, r * 0.58);
      ctx.lineTo(r * 0.24, -r * 0.24);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(r * 0.42, -r * 0.42, r * 0.34, Math.PI * 0.15, Math.PI * 1.65);
      ctx.stroke();
      break;
    }

    case 'cloudwatch': {
      // AWS CloudWatch pulse bars + smile arc
      ctx.fillRect(-r * 0.62, -r * 0.1, r * 0.24, r * 0.52);
      ctx.fillRect(-r * 0.12, -r * 0.58, r * 0.24, r * 1.0);
      ctx.fillRect(r * 0.38, -r * 0.32, r * 0.24, r * 0.74);
      // Iconic AWS smile arrow underneath
      ctx.beginPath();
      ctx.moveTo(-r * 0.68, r * 0.58);
      ctx.quadraticCurveTo(0, r * 0.92, r * 0.68, r * 0.56);
      ctx.lineTo(r * 0.48, r * 0.46);
      ctx.stroke();
      break;
    }

    case 'cloudtrail': {
      // AWS Cloud + stepped audit trail
      drawCloudPath(ctx, r * 0.86);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.46, r * 0.62);
      ctx.quadraticCurveTo(0, r * 0.9, r * 0.52, r * 0.6);
      ctx.stroke();
      break;
    }

    case 'awsconfig': {
      // Hexagonal compliance gear
      drawHexagonPath(ctx, r * 0.78);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.32, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'docker': {
      // Iconic Docker container whale silhouette!
      const cw = r * 0.24;
      const ch = r * 0.2;
      const gap = r * 0.05;
      // Stacked containers
      const boxes: [number, number][] = [
        [-0.52, -0.34],
        [-0.22, -0.34],
        [0.08, -0.34],
        [-0.22, -0.6],
        [0.08, -0.6],
      ];
      boxes.forEach(([bx, by]) => {
        ctx.fillRect(r * bx, r * by, cw, ch);
      });
      // Whale hull
      ctx.beginPath();
      ctx.moveTo(-r * 0.78, -r * 0.04);
      ctx.lineTo(r * 0.46, -r * 0.04);
      ctx.quadraticCurveTo(r * 0.64, -r * 0.34, r * 0.86, -r * 0.18);
      ctx.quadraticCurveTo(r * 0.72, r * 0.06, r * 0.54, r * 0.12);
      ctx.quadraticCurveTo(r * 0.34, r * 0.68, -r * 0.22, r * 0.64);
      ctx.quadraticCurveTo(-r * 0.82, r * 0.58, -r * 0.78, -r * 0.04);
      ctx.closePath();
      ctx.fill();
      // Eye cutout
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(-r * 0.42, r * 0.2, r * 0.075, 0, Math.PI * 2);
      ctx.fill();
      void gap;
      break;
    }

    case 'windows': {
      // Iconic 4-pane Windows grid
      const g = r * 0.08;
      const s = r * 0.64;
      ctx.fillRect(-s - g, -s - g, s, s);
      ctx.fillRect(g, -s - g, s, s);
      ctx.fillRect(-s - g, g, s, s);
      ctx.fillRect(g, g, s, s);
      break;
    }

    case 'network': {
      // TCP/IP connected 3-node topology
      const nodes: [number, number][] = [
        [0, -r * 0.62],
        [-r * 0.64, r * 0.46],
        [r * 0.64, r * 0.46],
      ];
      ctx.beginPath();
      ctx.moveTo(nodes[0][0], nodes[0][1]);
      ctx.lineTo(nodes[1][0], nodes[1][1]);
      ctx.lineTo(nodes[2][0], nodes[2][1]);
      ctx.closePath();
      ctx.stroke();
      nodes.forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, r * 0.2, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }

    case 'bash': {
      // Iconic Bash >_ inside terminal bezel
      ctx.strokeRect(-r * 0.84, -r * 0.64, r * 1.68, r * 1.28);
      ctx.lineWidth = sw * 1.15;
      ctx.beginPath();
      ctx.moveTo(-r * 0.46, -r * 0.24);
      ctx.lineTo(-r * 0.14, 0);
      ctx.lineTo(-r * 0.46, r * 0.24);
      ctx.moveTo(r * 0.04, r * 0.24);
      ctx.lineTo(r * 0.5, r * 0.24);
      ctx.stroke();
      break;
    }

    case 'git': {
      // Iconic Git branch commit graph
      ctx.lineWidth = sw * 1.1;
      ctx.beginPath();
      ctx.moveTo(-r * 0.36, -r * 0.52);
      ctx.lineTo(-r * 0.36, r * 0.52);
      ctx.moveTo(-r * 0.36, r * 0.18);
      ctx.quadraticCurveTo(-r * 0.36, -r * 0.2, r * 0.38, -r * 0.26);
      ctx.stroke();
      const pts: [number, number][] = [
        [-r * 0.36, -r * 0.56],
        [-r * 0.36, r * 0.56],
        [r * 0.42, -r * 0.26],
      ];
      pts.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, r * 0.19, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }

    case 'github': {
      // Iconic GitHub cat-ears silhouette inside badge circle
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = accent;
      // Cat head + ears cutout
      ctx.beginPath();
      ctx.arc(0, r * 0.08, r * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-r * 0.34, -r * 0.12);
      ctx.lineTo(-r * 0.42, -r * 0.52);
      ctx.lineTo(-r * 0.1, -r * 0.3);
      ctx.moveTo(r * 0.34, -r * 0.12);
      ctx.lineTo(r * 0.42, -r * 0.52);
      ctx.lineTo(r * 0.1, -r * 0.3);
      ctx.fill();
      ctx.fillRect(-r * 0.24, r * 0.36, r * 0.48, r * 0.46);
      break;
    }

    case 'cloudflare': {
      // Iconic Cloudflare cloud + sunburst rays
      drawCloudPath(ctx, r * 0.9);
      ctx.fill();
      ctx.lineWidth = sw * 0.85;
      ctx.beginPath();
      ctx.moveTo(r * 0.48, -r * 0.62);
      ctx.lineTo(r * 0.72, -r * 0.82);
      ctx.moveTo(r * 0.68, -r * 0.34);
      ctx.lineTo(r * 0.94, -r * 0.4);
      ctx.stroke();
      break;
    }

    case 'vercel': {
      // Iconic Vercel solid equilateral triangle
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.74);
      ctx.lineTo(r * 0.82, r * 0.66);
      ctx.lineTo(-r * 0.82, r * 0.66);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'ssh':
    case 'lock': {
      // Crisp security padlock
      ctx.beginPath();
      ctx.arc(0, -r * 0.26, r * 0.36, Math.PI, 0);
      ctx.lineTo(r * 0.36, r * 0.04);
      ctx.moveTo(-r * 0.36, -r * 0.26);
      ctx.lineTo(-r * 0.36, r * 0.04);
      ctx.stroke();
      ctx.fillRect(-r * 0.58, r * 0.02, r * 1.16, r * 0.72);
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(0, r * 0.34, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'iam': {
      // User identity shield badge
      ctx.beginPath();
      ctx.arc(0, -r * 0.32, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, r * 0.66, r * 0.56, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      break;
    }

    case 'python': {
      // Iconic Python interlocking twin-snake emblem!
      // Top-left snake
      ctx.beginPath();
      ctx.roundRect(-r * 0.44, -r * 0.76, r * 0.84, r * 0.58, r * 0.26);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(-r * 0.74, -r * 0.34, r * 0.58, r * 0.68, r * 0.24);
      ctx.fill();
      // Bottom-right interlocking snake (outlined / slightly offset for clear two-tone read)
      ctx.strokeStyle = fg;
      ctx.lineWidth = sw * 1.05;
      ctx.beginPath();
      ctx.roundRect(-r * 0.38, r * 0.16, r * 0.84, r * 0.58, r * 0.26);
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(r * 0.16, -r * 0.34, r * 0.56, r * 0.68, r * 0.24);
      ctx.stroke();
      // Twin eyes
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(-r * 0.18, -r * 0.54, r * 0.09, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(r * 0.2, r * 0.5, r * 0.09, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'typescript': {
      // Iconic TypeScript TS square badge
      ctx.strokeRect(-r * 0.76, -r * 0.76, r * 1.52, r * 1.52);
      ctx.font = `900 ${Math.round(r * 0.96)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('TS', r * 0.64, r * 0.68);
      break;
    }

    case 'javascript': {
      // Iconic JavaScript JS square badge
      ctx.strokeRect(-r * 0.76, -r * 0.76, r * 1.52, r * 1.52);
      ctx.font = `900 ${Math.round(r * 0.96)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.fillText('JS', r * 0.64, r * 0.68);
      break;
    }

    case 'nextjs': {
      // Iconic Next.js circle with bold diagonal-slash N
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = sw * 1.15;
      ctx.beginPath();
      ctx.moveTo(-r * 0.32, r * 0.42);
      ctx.lineTo(-r * 0.32, -r * 0.4);
      ctx.lineTo(r * 0.46, r * 0.56);
      ctx.moveTo(r * 0.32, -r * 0.4);
      ctx.lineTo(r * 0.32, r * 0.08);
      ctx.stroke();
      break;
    }

    case 'react': {
      // Iconic React 3-orbit atom!
      ctx.lineWidth = sw * 0.82;
      [0, Math.PI / 3, -Math.PI / 3].forEach((rot) => {
        ctx.save();
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.84, r * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'htmlcss': {
      // Iconic HTML5 / CSS3 pentagonal shield with 5/<>
      ctx.beginPath();
      ctx.moveTo(-r * 0.68, -r * 0.74);
      ctx.lineTo(r * 0.68, -r * 0.74);
      ctx.lineTo(r * 0.54, r * 0.52);
      ctx.lineTo(0, r * 0.78);
      ctx.lineTo(-r * 0.54, r * 0.52);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.32, -r * 0.34);
      ctx.lineTo(-r * 0.28, -r * 0.34);
      ctx.lineTo(-r * 0.24, 0);
      ctx.lineTo(r * 0.26, 0);
      ctx.lineTo(r * 0.2, r * 0.36);
      ctx.lineTo(0, r * 0.46);
      ctx.lineTo(-r * 0.24, r * 0.36);
      ctx.stroke();
      break;
    }

    case 'php': {
      // Iconic PHP horizontal ellipse with bold php text
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.88, r * 0.54, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.font = `900 italic ${Math.round(r * 0.66)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('php', 0, r * 0.04);
      break;
    }

    case 'cpp': {
      // Iconic C++ hexagon badge
      drawHexagonPath(ctx, r * 0.84);
      ctx.stroke();
      ctx.font = `900 ${Math.round(r * 0.66)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('C++', 0, r * 0.04);
      break;
    }

    case 'assembly': {
      // CPU silicon package with edge pins
      ctx.strokeRect(-r * 0.46, -r * 0.46, r * 0.92, r * 0.92);
      ctx.fillRect(-r * 0.2, -r * 0.2, r * 0.4, r * 0.4);
      ctx.lineWidth = sw * 0.85;
      [-0.24, 0, 0.24].forEach((p) => {
        ctx.beginPath();
        ctx.moveTo(r * p, -r * 0.46);
        ctx.lineTo(r * p, -r * 0.78);
        ctx.moveTo(r * p, r * 0.46);
        ctx.lineTo(r * p, r * 0.78);
        ctx.moveTo(-r * 0.46, r * p);
        ctx.lineTo(-r * 0.78, r * p);
        ctx.moveTo(r * 0.46, r * p);
        ctx.lineTo(r * 0.78, r * p);
        ctx.stroke();
      });
      break;
    }

    case 'debug': {
      // Bug silhouette with crossed antennae
      ctx.beginPath();
      ctx.ellipse(0, r * 0.14, r * 0.4, r * 0.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -r * 0.42, r * 0.2, Math.PI, 0);
      ctx.stroke();
      [-0.1, 0.18, 0.46].forEach((yn) => {
        ctx.beginPath();
        ctx.moveTo(-r * 0.4, r * yn);
        ctx.lineTo(-r * 0.74, r * yn);
        ctx.moveTo(r * 0.4, r * yn);
        ctx.lineTo(r * 0.74, r * yn);
        ctx.stroke();
      });
      break;
    }

    case 'prototype': {
      // High-energy lightning spark
      ctx.beginPath();
      ctx.moveTo(r * 0.14, -r * 0.8);
      ctx.lineTo(-r * 0.54, r * 0.08);
      ctx.lineTo(0, r * 0.08);
      ctx.lineTo(-r * 0.14, r * 0.8);
      ctx.lineTo(r * 0.54, -r * 0.08);
      ctx.lineTo(0, -r * 0.08);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'ship':
    case 'rocket': {
      // Crisp launch rocket
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.82);
      ctx.quadraticCurveTo(r * 0.42, -r * 0.28, r * 0.34, r * 0.38);
      ctx.lineTo(-r * 0.34, r * 0.38);
      ctx.quadraticCurveTo(-r * 0.42, -r * 0.28, 0, -r * 0.82);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -r * 0.14, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-r * 0.34, r * 0.14);
      ctx.lineTo(-r * 0.62, r * 0.54);
      ctx.lineTo(-r * 0.28, r * 0.42);
      ctx.moveTo(r * 0.34, r * 0.14);
      ctx.lineTo(r * 0.62, r * 0.54);
      ctx.lineTo(r * 0.28, r * 0.42);
      ctx.stroke();
      break;
    }

    case 'deloitte': {
      // Iconic Deloitte bold D + signature dot
      ctx.font = `900 ${Math.round(r * 1.2)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('D', -r * 0.16, r * 0.06);
      ctx.beginPath();
      ctx.arc(r * 0.5, r * 0.36, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'mastercard': {
      // Iconic Mastercard overlapping twin circles!
      ctx.lineWidth = sw * 1.1;
      ctx.beginPath();
      ctx.arc(-r * 0.34, 0, r * 0.48, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(r * 0.34, 0, r * 0.48, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(r * 0.34, 0, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      break;
    }

    case 'eccouncil': {
      drawShieldPath(ctx, r * 0.86);
      ctx.stroke();
      ctx.font = `900 ${Math.round(r * 0.68)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('EC', 0, r * 0.04);
      break;
    }

    case 'cad': {
      // Faceted precision diamond gem / CAD polygon
      ctx.beginPath();
      ctx.moveTo(-r * 0.5, -r * 0.6);
      ctx.lineTo(r * 0.5, -r * 0.6);
      ctx.lineTo(r * 0.84, -r * 0.12);
      ctx.lineTo(0, r * 0.76);
      ctx.lineTo(-r * 0.84, -r * 0.12);
      ctx.closePath();
      ctx.stroke();
      ctx.lineWidth = sw * 0.75;
      ctx.beginPath();
      ctx.moveTo(-r * 0.84, -r * 0.12);
      ctx.lineTo(r * 0.84, -r * 0.12);
      ctx.moveTo(-r * 0.34, -r * 0.12);
      ctx.lineTo(0, r * 0.76);
      ctx.lineTo(r * 0.34, -r * 0.12);
      ctx.stroke();
      break;
    }

    case 'support': {
      // Headset silhouette
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.64, Math.PI, 0);
      ctx.stroke();
      ctx.fillRect(-r * 0.78, -r * 0.04, r * 0.28, r * 0.54);
      ctx.fillRect(r * 0.5, -r * 0.04, r * 0.28, r * 0.54);
      ctx.beginPath();
      ctx.moveTo(r * 0.6, r * 0.48);
      ctx.quadraticCurveTo(r * 0.55, r * 0.78, r * 0.1, r * 0.78);
      ctx.stroke();
      break;
    }

    case 'remote': {
      // Globe + orbital sync arcs
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.52, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.86, r * 0.3, -0.45, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'bilingual': {
      // Overlapping translation speech bubbles
      ctx.strokeRect(-r * 0.76, -r * 0.58, r * 0.96, r * 0.76);
      ctx.font = `800 ${Math.round(r * 0.52)}px "Plus Jakarta Sans", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('A', -r * 0.28, -r * 0.18);
      ctx.fillRect(-r * 0.12, -r * 0.1, r * 0.9, r * 0.72);
      ctx.fillStyle = accent;
      ctx.fillText('BN', r * 0.33, r * 0.28);
      break;
    }

    case 'zooniverse': {
      // Saturn-like citizen science ringed planet
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = sw * 0.9;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.92, r * 0.26, -0.4, 0, Math.PI * 2);
      ctx.stroke();
      break;
    }

    case 'camera': {
      // 35mm documentary camera
      ctx.strokeRect(-r * 0.8, -r * 0.42, r * 1.6, r * 1.04);
      ctx.beginPath();
      ctx.moveTo(-r * 0.36, -r * 0.42);
      ctx.lineTo(-r * 0.22, -r * 0.68);
      ctx.lineTo(r * 0.22, -r * 0.68);
      ctx.lineTo(r * 0.36, -r * 0.42);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.13, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'graduation': {
      // Academic mortarboard
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.62);
      ctx.lineTo(r * 0.86, -r * 0.18);
      ctx.lineTo(0, r * 0.24);
      ctx.lineTo(-r * 0.86, -r * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, r * 0.04);
      ctx.lineTo(-r * 0.48, r * 0.48);
      ctx.quadraticCurveTo(0, r * 0.72, r * 0.48, r * 0.48);
      ctx.lineTo(r * 0.48, r * 0.04);
      ctx.stroke();
      break;
    }

    case 'cable': {
      // Ethernet RJ45 jack + cable
      ctx.strokeRect(-r * 0.48, -r * 0.7, r * 0.96, r * 0.86);
      ctx.beginPath();
      ctx.moveTo(-r * 0.22, -r * 0.7);
      ctx.lineTo(-r * 0.22, -r * 0.36);
      ctx.moveTo(0, -r * 0.7);
      ctx.lineTo(0, -r * 0.36);
      ctx.moveTo(r * 0.22, -r * 0.7);
      ctx.lineTo(r * 0.22, -r * 0.36);
      ctx.moveTo(0, r * 0.16);
      ctx.lineTo(0, r * 0.78);
      ctx.stroke();
      break;
    }

    case 'lab-flag': {
      // CTF capture flag
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, r * 0.74);
      ctx.lineTo(-r * 0.48, -r * 0.74);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, -r * 0.7);
      ctx.lineTo(r * 0.68, -r * 0.34);
      ctx.lineTo(-r * 0.48, r * 0.04);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'journal': {
      // QuietPages open daybook
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.46);
      ctx.quadraticCurveTo(-r * 0.45, -r * 0.66, -r * 0.8, -r * 0.44);
      ctx.lineTo(-r * 0.8, r * 0.56);
      ctx.quadraticCurveTo(-r * 0.45, r * 0.38, 0, r * 0.58);
      ctx.quadraticCurveTo(r * 0.45, r * 0.38, r * 0.8, r * 0.56);
      ctx.lineTo(r * 0.8, -r * 0.44);
      ctx.quadraticCurveTo(r * 0.45, -r * 0.66, 0, -r * 0.46);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.46);
      ctx.lineTo(0, r * 0.58);
      ctx.stroke();
      break;
    }

    case 'ballot': {
      // OnlineVoting ballot box + check
      ctx.strokeRect(-r * 0.74, -r * 0.16, r * 1.48, r * 0.84);
      ctx.beginPath();
      ctx.moveTo(-r * 0.4, -r * 0.16);
      ctx.lineTo(-r * 0.4, -r * 0.68);
      ctx.lineTo(r * 0.4, -r * 0.68);
      ctx.lineTo(r * 0.4, -r * 0.16);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.24, r * 0.26);
      ctx.lineTo(-r * 0.04, r * 0.46);
      ctx.lineTo(r * 0.3, r * 0.08);
      ctx.stroke();
      break;
    }

    case 'bus': {
      // Bus Ticket CLI silhouette
      ctx.strokeRect(-r * 0.72, -r * 0.64, r * 1.44, r * 1.06);
      ctx.beginPath();
      ctx.moveTo(-r * 0.72, 0);
      ctx.lineTo(r * 0.72, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-r * 0.4, r * 0.54, r * 0.14, 0, Math.PI * 2);
      ctx.arc(r * 0.4, r * 0.54, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'pin': {
      // Location pin (Dhaka)
      ctx.beginPath();
      ctx.arc(0, -r * 0.24, r * 0.46, Math.PI * 0.85, Math.PI * 0.15);
      ctx.lineTo(0, r * 0.76);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -r * 0.24, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'spacebar': {
      // Drawn via custom wide layout inside createKeycapTopTexture
      break;
    }
  }

  ctx.restore();
}

function drawShieldPath(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.78, -r * 0.64);
  ctx.lineTo(r * 0.68, r * 0.18);
  ctx.quadraticCurveTo(r * 0.48, r * 0.66, 0, r * 0.96);
  ctx.quadraticCurveTo(-r * 0.48, r * 0.66, -r * 0.68, r * 0.18);
  ctx.lineTo(-r * 0.78, -r * 0.64);
  ctx.closePath();
}

function drawHexagonPath(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function drawCloudPath(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.moveTo(-r * 0.56, r * 0.46);
  ctx.arc(-r * 0.48, r * 0.12, r * 0.34, Math.PI * 0.5, Math.PI * 1.48);
  ctx.arc(-r * 0.04, -r * 0.18, r * 0.42, Math.PI * 1.05, Math.PI * 1.92);
  ctx.arc(r * 0.44, r * 0.1, r * 0.36, Math.PI * 1.38, Math.PI * 0.5);
  ctx.closePath();
}

function drawDatabasePath(ctx: CanvasRenderingContext2D, r: number): void {
  ctx.beginPath();
  ctx.ellipse(0, -r * 0.54, r * 0.68, r * 0.24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-r * 0.68, -r * 0.54);
  ctx.lineTo(-r * 0.68, r * 0.52);
  ctx.ellipse(0, r * 0.52, r * 0.68, r * 0.24, 0, Math.PI, 0, true);
  ctx.lineTo(r * 0.68, -r * 0.54);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, -r * 0.02, r * 0.68, r * 0.22, 0, 0, Math.PI);
  ctx.stroke();
}
