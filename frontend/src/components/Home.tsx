import React, { useState, useRef, useEffect } from 'react';
import { useAgent } from './AgentProvider';
import { Send, Loader2, CheckCircle2, Circle, Trash2, Cpu, Sparkles } from 'lucide-react';

const Home: React.FC = () => {
    const { status, messages, isConnected, sendPrompt, clearMessages } = useAgent();
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && status === 'idle') {
            sendPrompt(input.trim());
            setInput('');
        }
    };

    const getStatusColor = () => {
        switch (status) {
            case 'planning':
                return 'bg-[#89b4fa] animate-pulse'; // Catppuccin Blue
            case 'executing':
                return 'bg-[#fab387] animate-pulse'; // Catppuccin Peach
            case 'idle':
                return isConnected ? 'bg-[#a6e3a1]' : 'bg-[#f38ba8]'; // Green / Red
            default:
                return 'bg-gray-500';
        }
    };

    const getStatusText = () => {
        if (!isConnected) return 'Disconnected';
        switch (status) {
            case 'planning':
                return 'Planning Task...';
            case 'executing':
                return 'Executing Sandbox Agent...';
            case 'idle':
                return 'Ready (Ollama Local)';
            default:
                return 'Unknown';
        }
    };

    const formatContent = (content: string) => {
        try {
            const parsed = JSON.parse(content);
            if (typeof parsed === 'object' && parsed !== null) {
                return (
                    <pre className="bg-[#181825] p-3 rounded-lg text-xs overflow-x-auto text-[#cdd6f4] border border-[#313244]">
                        {JSON.stringify(parsed, null, 2)}
                    </pre>
                );
            }
        } catch {
            // Not JSON
        }
        return content;
    };

    return (
        <div className="flex flex-col h-screen bg-[#1e1e2e] text-[#cdd6f4]">
            {/* Header */}
            <header className="glass-panel border-b border-[#313244] px-6 py-4 flex items-center justify-between z-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#89b4fa] to-[#cba6f7] flex items-center justify-center shadow-lg shadow-[#89b4fa]/20">
                        <Cpu className="text-[#1e1e2e]" size={22} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="font-bold text-lg text-white tracking-wide">ArbiterAI</h1>
                            <span className="text-[10px] bg-[#cba6f7]/20 text-[#cba6f7] px-2 py-0.5 rounded-full font-semibold border border-[#cba6f7]/30 flex items-center gap-1">
                                <Sparkles size={10} /> Noctua Prime
                            </span>
                        </div>
                        <p className="text-xs text-[#a6adc8]">Autonomous local code agent with Docker sandbox isolation</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-[#24273a] px-3 py-1.5 rounded-full border border-[#313244]">
                        <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor()}`} />
                        <span className="text-xs font-medium text-[#cdd6f4]">{getStatusText()}</span>
                    </div>

                    <button
                        onClick={clearMessages}
                        title="Clear History"
                        className="p-2 rounded-lg bg-[#24273a] hover:bg-[#313244] text-[#a6adc8] hover:text-white transition-colors border border-[#313244]"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </header>

            {/* Chat / Execution Stream Area */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 max-w-5xl mx-auto w-full">
                {messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4">
                        <div className="w-16 h-16 rounded-2xl bg-[#24273a] border border-[#313244] flex items-center justify-center text-[#89b4fa] shadow-xl">
                            <Cpu size={32} />
                        </div>
                        <h2 className="text-xl font-bold text-white">Welcome to ArbiterAI</h2>
                        <p className="text-sm text-[#a6adc8] leading-relaxed">
                            Describe a coding or engineering task below. ArbiterAI will plan the steps, execute commands in an isolated Docker sandbox, and solve your problem locally.
                        </p>
                        <div className="grid grid-cols-2 gap-2 w-full pt-4">
                            <button
                                onClick={() => sendPrompt('Refactor the python codebase and add unit tests')}
                                className="p-3 text-left rounded-xl glass-card hover:border-[#89b4fa]/50 transition-all text-xs text-[#cdd6f4]"
                            >
                                🧪 Refactor & Test Codebase
                            </button>
                            <button
                                onClick={() => sendPrompt('Analyze git repository status and suggest optimizations')}
                                className="p-3 text-left rounded-xl glass-card hover:border-[#89b4fa]/50 transition-all text-xs text-[#cdd6f4]"
                            >
                                📊 Analyze Git Repo Status
                            </button>
                        </div>
                    </div>
                ) : (
                    messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-3xl rounded-2xl p-4 shadow-xl ${
                                    message.role === 'user'
                                        ? 'bg-[#89b4fa] text-[#1e1e2e] font-medium'
                                        : 'glass-card text-[#cdd6f4]'
                                }`}
                            >
                                <div className="flex items-center gap-2 mb-2 text-xs opacity-75">
                                    <span className="font-semibold uppercase tracking-wider">
                                        {message.role === 'user' ? 'You' : 'Arbiter Agent'}
                                    </span>
                                </div>
                                <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed">
                                    {formatContent(message.content)}
                                </div>
                                <div className="text-[10px] opacity-60 mt-2 text-right">
                                    {message.timestamp.toLocaleTimeString()}
                                </div>
                            </div>
                        </div>
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="glass-panel border-t border-[#313244] px-6 py-4">
                <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={
                                !isConnected
                                    ? 'Connecting to backend server...'
                                    : status !== 'idle'
                                        ? 'Agent is working on task...'
                                        : 'Describe a task for ArbiterAI (e.g. "Create a FastAPI endpoint for user auth")...'
                            }
                            disabled={!isConnected || status !== 'idle'}
                            className="flex-1 bg-[#181825] text-white rounded-xl px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#89b4fa] disabled:opacity-50 disabled:cursor-not-allowed border border-[#313244] placeholder-[#45475a]"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || !isConnected || status !== 'idle'}
                            className="bg-[#89b4fa] hover:bg-[#b4befe] disabled:bg-[#313244] disabled:text-[#6c7086] disabled:cursor-not-allowed text-[#1e1e2e] font-semibold rounded-xl px-6 py-3.5 flex items-center gap-2 transition-all shadow-lg shadow-[#89b4fa]/20"
                        >
                            {status !== 'idle' ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    <span>Running...</span>
                                </>
                            ) : (
                                <>
                                    <Send size={20} />
                                    <span>Execute</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Home;
