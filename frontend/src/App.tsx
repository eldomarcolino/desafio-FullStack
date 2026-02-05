import { useEffect, useState } from "react";
import api from "./services/api";
import homeIllustration from "./assets/homeimage.png";
import {
  Trash2,
  UserPlus,
  X,
  Pencil,
  Eye,
  Search,
  Home,
  ShieldCheck,
  Users,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

interface User {
  id: number;
  nome: string;
  email: string;
  matricula: string;
}

function App() {
  const [activeMenu, setActiveMenu] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAccessControlOpen, setIsAccessControlOpen] = useState(false);

  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [matricula, setMatricula] = useState("");
  const [senha, setSenha] = useState("");

  const currentDate = new Date().toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const isPasswordValid = editingId
    ? senha === "" || senha.length >= 6
    : senha.length >= 6;
    
  const isFormValid =
    nome.trim() !== "" &&
    email.trim() !== "" &&
    matricula.trim() !== "" &&
    isPasswordValid;

  const fetchUsers = async () => {
    try {
      const response = await api.get("/users");
      setUsers(response.data);
    } catch {
      console.error("Erro ao conectar");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const filteredUsers = users.filter(
    (user) =>
      user.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.matricula.includes(searchTerm)
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleOpenCreate = () => {
    setEditingId(null);
    setNome("");
    setEmail("");
    setMatricula("");
    setSenha("");
    setIsFormOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingId(user.id);
    setNome(user.nome);
    setEmail(user.email);
    setMatricula(user.matricula);
    setSenha("");
    setIsFormOpen(true);
  };

  const handleOpenView = (user: User) => {
    setSelectedUser(user);
    setIsViewOpen(true);
  };

  const handleDeleteUser = async (id: number) => {
    if (confirm("Tem certeza?")) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch {
        alert("Erro ao deletar.");
      }
    }
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    const data: any = { nome, email, matricula };
    if (senha) data.senha = senha;
    try {
      if (editingId) await api.patch(`/users/${editingId}`, data);
      else {
        data.senha = senha;
        await api.post("/users", data);
      }
      setIsFormOpen(false);
      fetchUsers();
      alert("Salvo com sucesso!");
    } catch (error: any) {
      alert(error.response?.data?.message || "Erro");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "100vw",
        fontFamily: '"Inter", "Segoe UI", sans-serif',
        backgroundColor: "#f3f4f6",
      }}
    >
      <aside
        style={{
          width: isSidebarOpen ? "260px" : "70px",
          backgroundColor: "#0f172a",
          color: "white",
          display: "flex",
          flexDirection: "column",
          transition: "width 0.3s ease",
          flexShrink: 0,
          zIndex: 20,
        }}
      >
        <div style={{ padding: "24px", display: "flex", alignItems: "center", gap: "12px", height: "64px", boxSizing: "border-box" }}>
          <div style={{ minWidth: "28px", height: "28px", backgroundColor: "#06b6d4", borderRadius: "50%", display: isSidebarOpen ? "none" : "block" }}></div>
          {isSidebarOpen && (
            <h1 style={{ fontSize: "22px", margin: 0, fontWeight: "800", whiteSpace: "nowrap", letterSpacing: "-0.5px" }}>
              <span style={{ color: "#06b6d4" }}>Wen</span>Lock<span style={{ color: "#06b6d4" }}>.</span>
            </h1>
          )}
        </div>

        <nav style={{ flex: 1, marginTop: "20px", padding: "0 12px", overflowX: "hidden" }}>
          <MenuItem icon={<Home size={20} />} label="Home" isOpen={isSidebarOpen} isActive={activeMenu === "home"} onClick={() => setActiveMenu("home")} />
          <MenuItem icon={<ShieldCheck size={20} />} label="Controle de Acesso" isOpen={isSidebarOpen} isActive={false} hasDropdown isDropdownOpen={isAccessControlOpen} onClick={() => setIsAccessControlOpen(!isAccessControlOpen)} />
          {isAccessControlOpen && isSidebarOpen && (
            <div style={{ animation: "fadeIn 0.3s ease" }}>
              <MenuItem icon={<Users size={20} />} label="Usuários" isOpen={true} isActive={activeMenu === "users"} onClick={() => setActiveMenu("users")} isSubmenu />
            </div>
          )}
        </nav>

        {isSidebarOpen && (
          <div style={{ padding: "24px", fontSize: "11px", color: "#64748b", whiteSpace: "nowrap" }}>
            <p style={{ margin: "0 0 4px" }}>© WenLock</p>
            <p style={{ margin: 0 }}>Power by Conecthus</p>
            <p style={{ margin: 0 }}>V 0.0.0</p>
          </div>
        )}
      </aside>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, position: "relative" }}>
        <header style={{ height: "64px", backgroundColor: "white", display: "flex", justifyContent: "flex-end", alignItems: "center", padding: "0 32px", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", position: "relative", zIndex: 10 }}>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid #e2e8f0", backgroundColor: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "absolute", left: 0, marginLeft: "-16px", color: "#64748b", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
            {isSidebarOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
          
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "36px", height: "36px", backgroundColor: "#0f172a", borderRadius: "50%", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 600 }}>U</div>
          </div>
        </header>

        <main style={{ padding: "32px", flex: 1, display: "flex", flexDirection: "column", overflowY: "auto" }}>
          {activeMenu === "home" && (
            <>
              <h2 style={{ fontSize: "24px", color: "#0f172a", marginBottom: "24px", fontWeight: 700 }}>Home</h2>
              <div style={{ backgroundColor: "white", borderRadius: "16px", padding: "40px", flex: 1, display: "flex", flexDirection: "column", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
                <div style={{ alignSelf: "flex-start", marginBottom: "40px" }}>
                  <h2 style={{ fontSize: "26px", color: "#1e293b", margin: "0 0 8px", fontWeight: 700 }}>Olá Usuário!</h2>
                  <p style={{ color: "#64748b", margin: 0, fontSize: "14px" }}>{currentDate}</p>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  <img src={homeIllustration} alt="Ilustração Home" style={{ maxWidth: "380px", height: "auto", marginBottom: "40px" }} onError={(e) => { e.currentTarget.style.display = "none"; }} />
                  <div style={{ padding: "14px 40px", border: "1px solid #e2e8f0", borderRadius: "8px", color: "#0f172a", fontWeight: 600, backgroundColor: "#f8fafc" }}>Bem-vindo ao WenLock!</div>
                </div>
              </div>
            </>
          )}

          {activeMenu === "users" && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
              <h2 style={{ fontSize: "24px", color: "#0f172a", marginBottom: "24px", fontWeight: 700 }}>Gerenciamento de Usuários</h2>
              <div style={{ backgroundColor: "white", borderRadius: "16px", padding: "24px", flex: 1, display: "flex", flexDirection: "column", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
                
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px", flexWrap: "wrap", gap: "16px" }}>
                  <button onClick={handleOpenCreate} style={btnPrimaryStyle}><UserPlus size={18} /> Novo Usuário</button>
                  <div style={{ position: "relative", flex: 1, maxWidth: "400px" }}>
                    <Search size={18} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
                    <input type="text" placeholder="Buscar usuário..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={searchInputStyle} />
                  </div>
                </div>

                <div style={{ overflowX: "auto", flex: 1 }}>
                  <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0 }}>
                    <thead>
                      <tr style={{ backgroundColor: "#f8fafc" }}>
                        <th style={thStyle}>ID</th>
                        <th style={thStyle}>Nome</th>
                        <th style={thStyle}>Email</th>
                        <th style={thStyle}>Matrícula</th>
                        <th style={{ ...thStyle, textAlign: "center" }}>Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentUsers.map((user, index) => (
                        <tr key={user.id} style={{ backgroundColor: index % 2 === 0 ? "white" : "#fcfcfc" }}>
                          <td style={tdStyle}>{user.id}</td>
                          <td style={{ ...tdStyle, fontWeight: 500 }}>{user.nome}</td>
                          <td style={tdStyle}>{user.email}</td>
                          <td style={tdStyle}>{user.matricula}</td>
                          <td style={{ ...tdStyle, textAlign: "center", display: "flex", justifyContent: "center", gap: "8px" }}>
                            <ActionButton icon={<Eye size={18} />} color="#0ea5e9" onClick={() => handleOpenView(user)} />
                            <ActionButton icon={<Pencil size={18} />} color="#f59e0b" onClick={() => handleOpenEdit(user)} />
                            <ActionButton icon={<Trash2 size={18} />} color="#ef4444" onClick={() => handleDeleteUser(user.id)} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  {filteredUsers.length === 0 && (
                    <p style={{ textAlign: "center", color: "#94a3b8", padding: "32px" }}>Nenhum usuário encontrado.</p>
                  )}
                </div>

                <div style={{ marginTop: '20px', borderTop: '1px solid #e2e8f0', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
                  <div style={{ color: '#64748b', fontSize: '14px', fontWeight: 500 }}>
                    Total de registros: <span style={{ color: '#0f172a', fontWeight: 'bold' }}>{filteredUsers.length}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#64748b' }}>
                      <span>Itens por página:</span>
                      <select value={itemsPerPage} onChange={(e) => { setItemsPerPage(Number(e.target.value)); setCurrentPage(1); }} style={{ padding: '6px', borderRadius: '6px', border: '1px solid #e2e8f0', color: '#0f172a', outline: 'none', cursor: 'pointer' }}>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={30}>30</option>
                        <option value={40}>40</option>
                        <option value={50}>50</option>
                      </select>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <PaginationButton onClick={() => setCurrentPage(1)} disabled={currentPage === 1} icon={<ChevronsLeft size={16} />} />
                      <PaginationButton onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} icon={<ChevronLeft size={16} />} />
                      <span style={{ fontSize: '13px', margin: '0 8px', color: '#0f172a', fontWeight: 500 }}>
                        Página {currentPage} de {totalPages || 1}
                      </span>
                      <PaginationButton onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages || totalPages === 0} icon={<ChevronRight size={16} />} />
                      <PaginationButton onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages || totalPages === 0} icon={<ChevronsRight size={16} />} />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}
        </main>
      </div>

      {isFormOpen && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, color: "#0f172a" }}>{editingId ? "Editar" : "Novo"} Usuário</h3>
              <button onClick={() => setIsFormOpen(false)} style={closeStyle}><X size={20} /></button>
            </div>
            <form onSubmit={handleSaveUser} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} style={inputStyle} required />
              <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} required />
              <input placeholder="Matrícula" value={matricula} onChange={(e) => setMatricula(e.target.value)} style={inputStyle} required />
              <input type="password" placeholder="Senha" value={senha} onChange={(e) => setSenha(e.target.value)} style={inputStyle} />
              <button type="submit" disabled={!isFormValid} style={isFormValid ? btnPrimaryStyle : btnDisabledStyle}>Salvar</button>
            </form>
          </div>
        </div>
      )}
      {isViewOpen && selectedUser && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
              <h3 style={{ margin: 0, color: "#0f172a" }}>Detalhes</h3>
              <button onClick={() => setIsViewOpen(false)} style={closeStyle}><X size={20} /></button>
            </div>
            <p><strong>Nome:</strong> {selectedUser.nome}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Matrícula:</strong> {selectedUser.matricula}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const MenuItem = ({ icon, label, isOpen, isActive, hasDropdown, onClick, isDropdownOpen, isSubmenu }: any) => {
  const activeBg = "#06b6d4";
  const activeText = "#0f172a";
  const inactiveText = "#94a3b8";
  return (
    <div onClick={onClick} style={{ display: "flex", alignItems: "center", padding: "10px 16px", cursor: "pointer", backgroundColor: isActive ? activeBg : "transparent", color: isActive ? activeText : inactiveText, borderRadius: "8px", marginBottom: "4px", fontWeight: isActive ? 600 : 500, transition: "all 0.2s ease", marginLeft: isSubmenu ? "20px" : "10px", marginRight: "10px", position: "relative" }}>
      <div style={{ display: "flex", color: isActive ? activeText : inactiveText }}>{icon}</div>
      <div style={{ marginLeft: "12px", flex: 1, opacity: isOpen ? 1 : 0, transition: "opacity 0.2s", display: "flex", alignItems: "center", justifyContent: "space-between", overflow: "hidden" }}>
        <span>{label}</span>
        {hasDropdown && <ChevronDown size={16} style={{ transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", color: isActive ? activeText : inactiveText }} />}
      </div>
    </div>
  );
};

const ActionButton = ({ icon, color, onClick }: any) => (
  <button onClick={onClick} style={{ border: "none", background: "#f1f5f9", padding: "8px", borderRadius: "6px", color: color, cursor: "pointer", display: "flex", transition: "background 0.2s" }} onMouseOver={(e) => (e.currentTarget.style.background = "#e2e8f0")} onMouseOut={(e) => (e.currentTarget.style.background = "#f1f5f9")}>
    {icon}
  </button>
);

const PaginationButton = ({ onClick, disabled, icon }: any) => (
  <button onClick={onClick} disabled={disabled} style={{ background: disabled ? 'transparent' : 'white', border: disabled ? '1px solid #f1f5f9' : '1px solid #e2e8f0', borderRadius: '6px', padding: '5px', cursor: disabled ? 'not-allowed' : 'pointer', color: disabled ? '#cbd5e1' : '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} onMouseOver={(e) => !disabled && (e.currentTarget.style.background = '#f8fafc')} onMouseOut={(e) => !disabled && (e.currentTarget.style.background = 'white')}>
    {icon}
  </button>
);

const overlayStyle: React.CSSProperties = { position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(15, 23, 42, 0.4)", zIndex: 1000, display: "flex", justifyContent: "center", alignItems: "center", backdropFilter: "blur(2px)" };
const modalStyle: React.CSSProperties = { backgroundColor: "white", padding: "32px", borderRadius: "16px", width: "400px", boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1)" };
const inputStyle: React.CSSProperties = { padding: "12px 16px", border: "1px solid #e2e8f0", borderRadius: "8px", fontSize: "14px", outline: "none", transition: "border 0.2s", width: "100%", boxSizing: "border-box" };
const searchInputStyle: React.CSSProperties = { ...inputStyle, paddingLeft: "44px" };
const btnPrimaryStyle: React.CSSProperties = { padding: "12px 24px", backgroundColor: "#0f172a", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", fontWeight: 600, fontSize: "14px" };
const btnDisabledStyle: React.CSSProperties = { ...btnPrimaryStyle, backgroundColor: "#94a3b8", cursor: "not-allowed", opacity: 0.7 };
const thStyle: React.CSSProperties = { textAlign: "left", padding: "16px", color: "#475569", fontSize: "13px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", borderBottom: "1px solid #e2e8f0" };
const tdStyle: React.CSSProperties = { padding: "16px", color: "#334155", fontSize: "14px", borderBottom: "1px solid #f1f5f9" };
const closeStyle: React.CSSProperties = { background: "none", border: "none", cursor: "pointer", color: "#94a3b8" };

export default App;