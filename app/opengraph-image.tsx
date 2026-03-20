import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Hansen Quadros — Fullstack Developer & Data Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#0f172a',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Top accent line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '4px',
            background: 'linear-gradient(90deg, #3B82F6, #8B5CF6, #06B6D4)',
          }}
        />

        {/* Name */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: '#3B82F6',
            marginBottom: 24,
            letterSpacing: '-0.01em',
          }}
        >
          Hansen Quadros
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: '#F8FAFC',
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            marginBottom: 24,
          }}
        >
          Fullstack Developer &
          <br />
          Data Engineer
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 22,
            color: '#94A3B8',
            lineHeight: 1.5,
            maxWidth: 700,
            marginBottom: 40,
          }}
        >
          5+ years shipping production systems — AI platforms, data pipelines, and secure infrastructure.
        </div>

        {/* Tech badges */}
        <div style={{ display: 'flex', gap: 12 }}>
          {['.NET', 'Python', 'Node.js', 'React', 'GCP', 'DevSecOps'].map((tech) => (
            <div
              key={tech}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                border: '1px solid rgba(59, 130, 246, 0.3)',
                backgroundColor: 'rgba(59, 130, 246, 0.08)',
                fontSize: 16,
                color: '#94A3B8',
              }}
            >
              {tech}
            </div>
          ))}
        </div>

        {/* Location */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            right: 80,
            fontSize: 18,
            color: '#64748B',
          }}
        >
          Dubai, UAE
        </div>
      </div>
    ),
    { ...size },
  );
}
