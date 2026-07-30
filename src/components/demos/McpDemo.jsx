import React, { useState } from 'react';
import { Cpu, Server, Database, GitBranch, ShieldCheck } from 'lucide-react';

export default function McpDemo() {
  const [activeServers, setActiveServers] = useState(['postgres', 'github']);

  const toggleServer = (id) => {
    if (activeServers.includes(id)) {
      setActiveServers(activeServers.filter((s) => s !== id));
    } else {
      setActiveServers([...activeServers, id]);
    }
  };

  const servers = [
    { id: 'postgres', name: 'PostgreSQL DB Server', icon: Database, tools: ['run_sql_query', 'list_tables'] },
    { id: 'github', name: 'GitHub Repo Server', icon: GitBranch, tools: ['create_issue', 'get_commit_history'] },
    { id: 'drive', name: 'Google Drive Server', icon: Server, tools: ['read_file_content', 'search_docs'] }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Cpu style={{ width: 20, height: 20, color: '#92400E' }} />
          <h4 style={{ fontWeight: 600, color: '#111827' }}>Model Context Protocol (MCP) Architecture</h4>
        </div>
        <span className="font-mono" style={{ fontSize: 12, padding: '2px 8px', borderRadius: 4, backgroundColor: '#FEF3C7', color: '#78350F', border: '1px solid #FCD34D' }}>
          Open Standard Protocol
        </span>
      </div>

      <p style={{ fontSize: 12, color: '#4B5563' }}>
        MCP acts like a standardized USB-C interface, allowing any LLM Client application to connect securely to external data servers.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 12, alignItems: 'center' }}>
        <div style={{ backgroundColor: '#FFFFFF', padding: 12, border: '2px solid #D97706', borderRadius: 12, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 4, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
          <Cpu style={{ width: 24, height: 24, color: '#92400E', margin: '0 auto' }} />
          <div style={{ fontSize: 12, fontWeight: 700, color: '#111827' }}>LLM Host Application</div>
          <div className="font-mono" style={{ fontSize: 10, color: '#6B7280' }}>Claude Desktop / Cursor</div>
          <div style={{ marginTop: 8, fontSize: 10, backgroundColor: '#FFFBEB', color: '#78350F', padding: '4px 8px', borderRadius: 4, border: '1px solid #FDE68A' }}>
            MCP Client Active
          </div>
        </div>

        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 4, padding: '8px 0' }}>
          <div className="font-mono" style={{ fontSize: 12, fontWeight: 600, color: '#92400E', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
            <ShieldCheck style={{ width: 16, height: 16, color: '#059669' }} /> JSON-RPC 2.0
          </div>
          <div style={{ width: '100%', height: 4, backgroundColor: '#FCD34D', borderRadius: 20 }} />
          <div style={{ fontSize: 10, color: '#6B7280' }}>Secure Standardized Port</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {servers.map((srv) => {
            const Icon = srv.icon;
            const isConnected = activeServers.includes(srv.id);
            return (
              <button key={srv.id} onClick={() => toggleServer(srv.id)}
                style={{
                  width: '100%', padding: 10, borderRadius: 8, textAlign: 'left',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all 0.15s',
                  backgroundColor: isConnected ? '#F0FDFA' : '#F9FAFB',
                  border: `1px solid ${isConnected ? '#5EEAD4' : '#E5E7EB'}`,
                  color: isConnected ? '#042F2E' : '#9CA3AF',
                  boxShadow: isConnected ? '0 1px 2px rgba(0,0,0,0.05)' : 'none',
                }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon style={{ width: 16, height: 16, color: isConnected ? '#0F766E' : '#9CA3AF' }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600 }}>{srv.name}</div>
                    <div className="font-mono" style={{ fontSize: 10, opacity: 0.75 }}>{srv.tools.join(', ')}</div>
                  </div>
                </div>
                <span className="font-mono" style={{
                  fontSize: 10, padding: '2px 8px', borderRadius: 4,
                  backgroundColor: isConnected ? '#0F766E' : '#E5E7EB',
                  color: isConnected ? '#FFFFFF' : '#4B5563',
                }}>
                  {isConnected ? 'Connected' : 'Off'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="font-mono" style={{ backgroundColor: '#111827', color: '#5EEAD4', padding: 12, borderRadius: 8, fontSize: 11, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ color: '#9CA3AF', fontSize: 10 }}>MCP Tool Discovery Payload:</div>
        <div>
          {`{ "jsonrpc": "2.0", "result": { "tools": [ ${activeServers.map((s) => `"${s}_tool"`).join(', ')} ] } }`}
        </div>
      </div>
    </div>
  );
}
