import React, { useState, useEffect, useMemo } from 'react';
import {
  Users, UserPlus, FileSpreadsheet, FileText, TrendingUp, Calendar,
  CheckCircle2, Clock, AlertCircle, Search, Filter, Trash2, Edit3,
  Eye, Download, LogIn, LogOut, Shield, ChevronDown, ChevronUp,
  BarChart3, PieChart, Activity, DollarSign, Award, Check, X,
  Bell, UserCheck, RefreshCw, Printer, Briefcase, Plus, MoreHorizontal,
  ChevronRight, Building2, User
} from 'lucide-react';

const INITIAL_EMPLOYEES = [
  {
    id: 'EMP-001',
    name: 'Sarah Jenkins',
    email: 'sarah.j@company.com',
    phone: '+1 (555) 234-5678',
    department: 'Engineering',
    role: 'Senior Frontend Lead',
    salary: 125000,
    hireDate: '2022-03-15',
    status: 'Active',
    attendance: 'Present',
    performance: 4.8,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    notes: 'Consistently exceeds performance expectations. Key lead on UI architecture.'
  },
  {
    id: 'EMP-002',
    name: 'Michael Chen',
    email: 'm.chen@company.com',
    phone: '+1 (555) 345-6789',
    department: 'Engineering',
    role: 'Backend Architect',
    salary: 135000,
    hireDate: '2021-11-01',
    status: 'Active',
    attendance: 'Present',
    performance: 4.9,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    notes: 'Optimized API response times by 40% in Q2.'
  },
  {
    id: 'EMP-003',
    name: 'Elena Rostova',
    email: 'elena.r@company.com',
    phone: '+1 (555) 456-7890',
    department: 'Human Resources',
    role: 'HR Manager',
    salary: 95000,
    hireDate: '2020-06-10',
    status: 'Active',
    attendance: 'Present',
    performance: 4.6,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    notes: 'Heading recruitment for Q3 tech expansion.'
  },
  {
    id: 'EMP-004',
    name: 'David Kim',
    email: 'david.k@company.com',
    phone: '+1 (555) 567-8901',
    department: 'Product',
    role: 'Product Owner',
    salary: 110000,
    hireDate: '2023-01-20',
    status: 'Active',
    attendance: 'Remote',
    performance: 4.2,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    notes: 'Managing roadmap for enterprise SaaS integrations.'
  },
  {
    id: 'EMP-005',
    name: 'Amanda Martinez',
    email: 'a.martinez@company.com',
    phone: '+1 (555) 678-9012',
    department: 'Design',
    role: 'UX/UI Designer',
    salary: 92000,
    hireDate: '2023-05-12',
    status: 'Active',
    attendance: 'Late',
    performance: 4.5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    notes: 'Created brand design system and design components.'
  },
  {
    id: 'EMP-006',
    name: 'Robert Taylor',
    email: 'r.taylor@company.com',
    phone: '+1 (555) 789-0123',
    department: 'Marketing',
    role: 'Growth Specialist',
    salary: 88000,
    hireDate: '2022-08-01',
    status: 'On Leave',
    attendance: 'Absent',
    performance: 3.9,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    notes: 'On approved paternity leave.'
  },
  {
    id: 'EMP-007',
    name: 'Jessica Watson',
    email: 'j.watson@company.com',
    phone: '+1 (555) 890-1234',
    department: 'Finance',
    role: 'Financial Analyst',
    salary: 98000,
    hireDate: '2021-02-14',
    status: 'Active',
    attendance: 'Present',
    performance: 4.7,
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    notes: 'Lead auditor for internal compliance reviews.'
  },
  {
    id: 'EMP-008',
    name: 'Alex Vance',
    email: 'a.vance@company.com',
    phone: '+1 (555) 901-2345',
    department: 'Engineering',
    role: 'DevOps Engineer',
    salary: 118000,
    hireDate: '2023-09-01',
    status: 'Active',
    attendance: 'Remote',
    performance: 4.4,
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
    notes: 'Implemented automated CI/CD pipeline.'
  }
];

const DEPARTMENTS = ['All', 'Engineering', 'Human Resources', 'Product', 'Design', 'Marketing', 'Finance'];

export default function App() {
  const [currentUser, setCurrentUser] = useState({
    name: 'Elena Rostova',
    role: 'HR Manager',
    email: 'hr.admin@company.com',
    isAuthenticated: true
  });

  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('ems_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedEmployees, setSelectedEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Active selected record for view/edit/delete
  const [currentEmployee, setCurrentEmployee] = useState(null);
  
  // Form input state
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    department: 'Engineering',
    role: '',
    salary: '',
    hireDate: '',
    status: 'Active',
    attendance: 'Present',
    performance: 4.0,
    notes: ''
  });

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('ems_employees', JSON.stringify(employees));
  }, [employees]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            emp.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;
      const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;
      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [employees, searchTerm, departmentFilter, statusFilter]);

  const validateForm = () => {
    let errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email is required';
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    if (!formData.role.trim()) errs.role = 'Role title is required';
    if (!formData.salary || Number(formData.salary) <= 0) errs.salary = 'Valid salary is required';
    if (!formData.hireDate) errs.hireDate = 'Hire date is required';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleOpenAddModal = () => {
    const nextId = `EMP-00${employees.length + 1}`;
    setFormData({
      id: nextId,
      name: '',
      email: '',
      phone: '',
      department: 'Engineering',
      role: '',
      salary: '90000',
      hireDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      attendance: 'Present',
      performance: 4.0,
      notes: ''
    });
    setErrors({});
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (emp) => {
    setCurrentEmployee(emp);
    setFormData({ ...emp });
    setErrors({});
    setIsEditModalOpen(true);
  };

  const handleOpenViewModal = (emp) => {
    setCurrentEmployee(emp);
    setIsViewModalOpen(true);
  };

  const handleCreateEmployee = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newEmp = {
      ...formData,
      salary: Number(formData.salary),
      performance: Number(formData.performance),
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*100000)}?w=150`
    };

    setEmployees([newEmp, ...employees]);
    setIsAddModalOpen(false);
    showToast(`Employee ${newEmp.name} created successfully!`);
  };

  const handleUpdateEmployee = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setEmployees(employees.map(emp => emp.id === formData.id ? { ...formData, salary: Number(formData.salary), performance: Number(formData.performance) } : emp));
    setIsEditModalOpen(false);
    showToast(`Updated ${formData.name}'s details successfully!`);
  };

  const handleDeleteSingle = (emp) => {
    setCurrentEmployee(emp);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (currentEmployee) {
      setEmployees(employees.filter(e => e.id !== currentEmployee.id));
      setSelectedEmployees(selectedEmployees.filter(id => id !== currentEmployee.id));
      showToast(`Removed employee record ${currentEmployee.name}`, 'warning');
    } else if (selectedEmployees.length > 0) {
      setEmployees(employees.filter(e => !selectedEmployees.includes(e.id)));
      showToast(`Bulk deleted ${selectedEmployees.length} employee records`, 'warning');
      setSelectedEmployees([]);
    }
    setIsDeleteModalOpen(false);
    setCurrentEmployee(null);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedEmployees(filteredEmployees.map(emp => emp.id));
    } else {
      setSelectedEmployees([]);
    }
  };

  const handleSelectOne = (id) => {
    if (selectedEmployees.includes(id)) {
      setSelectedEmployees(selectedEmployees.filter(item => item !== id));
    } else {
      setSelectedEmployees([...selectedEmployees, id]);
    }
  };

  const exportToCSV = (dataToExport = employees, filename = 'employee_directory.csv') => {
    const headers = ['ID,Name,Email,Phone,Department,Role,Salary,Hire Date,Status,Attendance,Performance'];
    const rows = dataToExport.map(emp => 
      `"${emp.id}","${emp.name}","${emp.email}","${emp.phone}","${emp.department}","${emp.role}",${emp.salary},"${emp.hireDate}","${emp.status}","${emp.attendance}",${emp.performance}`
    );
    
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${dataToExport.length} records to ${filename}`);
  };

  const stats = useMemo(() => {
    const total = employees.length;
    const active = employees.filter(e => e.status === 'Active').length;
    const presentToday = employees.filter(e => e.attendance === 'Present' || e.attendance === 'Remote').length;
    const totalPayroll = employees.reduce((acc, curr) => acc + Number(curr.salary), 0);
    const avgPerformance = (employees.reduce((acc, curr) => acc + Number(curr.performance), 0) / (total || 1)).toFixed(1);

    const deptCounts = DEPARTMENTS.filter(d => d !== 'All').map(dept => ({
      name: dept,
      count: employees.filter(e => e.department === dept).length
    }));

    return { total, active, presentToday, totalPayroll, avgPerformance, deptCounts };
  }, [employees]);

  if (!currentUser.isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="h-14 w-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <Briefcase className="w-8 h-8" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-white mb-2">EMS Portal Login</h2>
          <p className="text-slate-400 text-center mb-6 text-sm">Enterprise Human Resource & Records System</p>
          
          <form onSubmit={(e) => { e.preventDefault(); setCurrentUser({ ...currentUser, isAuthenticated: true }); showToast('Welcome back, HR Manager!'); }} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Work Email</label>
              <input type="email" defaultValue="hr.admin@company.com" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" required />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">Password</label>
              <input type="password" defaultValue="••••••••••••" className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500" required />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-0" />
                Remember session
              </label>
              <a href="#" className="text-indigo-400 hover:underline">Forgot password?</a>
            </div>
            <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2">
              <LogIn className="w-4 h-4" /> Sign In to Dashboard
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-slate-700/60 text-center text-xs text-slate-400">
            Demo System Access Role: <span className="text-indigo-400 font-semibold">HR System Administrator</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Toast Notification Bar */}
      <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg shadow-xl border text-sm animate-bounce-short ${
            toast.type === 'warning' ? 'bg-amber-900/90 border-amber-600 text-amber-200' : 'bg-slate-800 border-indigo-500 text-white'
          }`}>
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Header Bar */}
      <header className="bg-slate-800/80 backdrop-blur border-b border-slate-700 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-xl text-white shadow-md shadow-indigo-500/20">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-white leading-tight">EmpPulse EMS</h1>
              <p className="text-xs text-slate-400">Employee & HR Operations Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={handleOpenAddModal}
              className="hidden sm:flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-lg transition shadow-md shadow-indigo-600/20"
            >
              <Plus className="w-4 h-4" /> Add Employee
            </button>

            <div className="h-6 w-px bg-slate-700 hidden sm:block"></div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-indigo-400 font-bold border border-slate-600">
                ER
              </div>
              <div className="hidden md:block">
                <p className="text-xs font-semibold text-slate-200">{currentUser.name}</p>
                <p className="text-[10px] text-slate-400">{currentUser.role}</p>
              </div>
              <button 
                onClick={() => setCurrentUser({ ...currentUser, isAuthenticated: false })} 
                className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-rose-400 transition"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full flex flex-col gap-6">
        
        {/* Navigation Tabs */}
        {}
        <div className="flex overflow-x-auto gap-2 border-b border-slate-800 pb-2 scrollbar-none">
          {[
            { id: 'dashboard', label: 'Dashboard & Analytics', icon: BarChart3 },
            { id: 'employees', label: 'Employee Records', icon: Users, badge: employees.length },
            { id: 'attendance', label: 'Attendance Tracking', icon: Clock },
            { id: 'reports', label: 'Reports & Exports', icon: FileSpreadsheet },
            { id: 'performance', label: 'Performance Metrics', icon: Award }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30' 
                    : 'bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-700/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {tab.badge !== undefined && (
                  <span className={`px-1.5 py-0.5 text-[10px] rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-700 text-slate-300'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: DASHBOARD & ANALYTICS */}
        {}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Quick KPI Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium">Total Employees</p>
                  <h3 className="text-2xl font-bold text-white mt-1">{stats.total}</h3>
                  <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" /> +12% from last month
                  </p>
                </div>
                <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium">Attendance Today</p>
                  <h3 className="text-2xl font-bold text-white mt-1">{stats.presentToday} / {stats.total}</h3>
                  <p className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
                    <UserCheck className="w-3 h-3" /> {Math.round((stats.presentToday / stats.total) * 100)}% attendance rate
                  </p>
                </div>
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                  <Clock className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium">Total Monthly Payroll</p>
                  <h3 className="text-2xl font-bold text-white mt-1">${(stats.totalPayroll / 12).toLocaleString('en-US', { maximumFractionDigits: 0 })}</h3>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Avg salary: ${(stats.totalPayroll / (stats.total || 1)).toLocaleString('en-US', { maximumFractionDigits: 0 })}/yr
                  </p>
                </div>
                <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                  <DollarSign className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 font-medium">Avg Performance Score</p>
                  <h3 className="text-2xl font-bold text-white mt-1">{stats.avgPerformance} / 5.0</h3>
                  <p className="text-[11px] text-purple-400 mt-1 flex items-center gap-1">
                    <Award className="w-3 h-3" /> High rating status
                  </p>
                </div>
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20">
                  <Activity className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Visual Analytics Charts Section (Bonus requirement) */}
            {}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Hiring Trend Chart */}
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-white">Hiring & Growth Trend</h4>
                      <p className="text-xs text-slate-400">New hires over the past 6 months</p>
                    </div>
                    <span className="text-xs px-2.5 py-1 bg-indigo-500/10 text-indigo-400 rounded-full border border-indigo-500/20 font-medium">
                      +28% YTD
                    </span>
                  </div>

                  {/* SVG Bar Visual */}
                  <div className="h-48 flex items-end justify-between gap-3 pt-6 pb-2 px-2">
                    {[
                      { month: 'Jan', count: 3, height: '40%' },
                      { month: 'Feb', count: 5, height: '65%' },
                      { month: 'Mar', count: 2, height: '30%' },
                      { month: 'Apr', count: 7, height: '85%' },
                      { month: 'May', count: 4, height: '55%' },
                      { month: 'Jun', count: 8, height: '95%' }
                    ].map((item, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                        <span className="text-[10px] text-slate-400 font-mono opacity-0 group-hover:opacity-100 transition">{item.count} hires</span>
                        <div className="w-full bg-slate-700/50 rounded-t-md h-full flex items-end p-1">
                          <div 
                            className="w-full bg-indigo-500 hover:bg-indigo-400 rounded-t transition-all duration-500 group-hover:shadow-lg group-hover:shadow-indigo-500/50" 
                            style={{ height: item.height }}
                          ></div>
                        </div>
                        <span className="text-xs text-slate-400 font-medium">{item.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Department Distribution */}
              <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-sm font-semibold text-white">Department Headcount</h4>
                      <p className="text-xs text-slate-400">Distribution across active departments</p>
                    </div>
                    <Building2 className="w-4 h-4 text-slate-400" />
                  </div>

                  <div className="space-y-3.5 mt-2">
                    {stats.deptCounts.map(dept => {
                      const percentage = Math.round((dept.count / (stats.total || 1)) * 100);
                      return (
                        <div key={dept.name} className="space-y-1">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-slate-300">{dept.name}</span>
                            <span className="text-slate-400">{dept.count} members ({percentage}%)</span>
                          </div>
                          <div className="h-2 w-full bg-slate-700/60 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-indigo-500 rounded-full transition-all duration-500" 
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Recent Employees */}
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-white">Recently Joined Team Members</h4>
                <button 
                  onClick={() => setActiveTab('employees')} 
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
                >
                  View All Directory <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {employees.slice(0, 3).map(emp => (
                  <div key={emp.id} className="bg-slate-900/60 border border-slate-700/50 p-4 rounded-xl flex items-center gap-3">
                    <img src={emp.avatar} alt={emp.name} className="w-12 h-12 rounded-full object-cover border border-slate-600" />
                    <div className="min-w-0 flex-1">
                      <h5 className="text-xs font-semibold text-white truncate">{emp.name}</h5>
                      <p className="text-[11px] text-indigo-400 truncate">{emp.role}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{emp.department} • Joined {emp.hireDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: EMPLOYEE MANAGEMENT & CRUD */}
        {}
        {activeTab === 'employees' && (
          <div className="space-y-4">
            
            {/* Controls Bar: Search, Filters, Bulk Actions */}
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              <div className="flex flex-1 items-center gap-3">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name, email or role..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-xs text-white rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                  >
                    {DEPARTMENTS.map(dept => (
                      <option key={dept} value={dept}>{dept === 'All' ? 'All Departments' : dept}</option>
                    ))}
                  </select>

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-700 text-xs text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-end md:self-auto">
                {selectedEmployees.length > 0 && (
                  <div className="flex items-center gap-2 mr-2">
                    <span className="text-xs text-indigo-300 font-medium bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md">
                      {selectedEmployees.length} selected
                    </span>
                    <button
                      onClick={() => { setCurrentEmployee(null); setIsDeleteModalOpen(true); }}
                      className="px-3 py-1.5 bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600 hover:text-white rounded-lg text-xs font-medium transition flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete Selected
                    </button>
                    <button
                      onClick={() => {
                        const selectedData = employees.filter(e => selectedEmployees.includes(e.id));
                        exportToCSV(selectedData, 'selected_employees.csv');
                      }}
                      className="px-3 py-1.5 bg-slate-700 text-slate-200 hover:bg-slate-600 rounded-lg text-xs font-medium transition flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" /> Export Selected
                    </button>
                  </div>
                )}

                <button
                  onClick={() => exportToCSV(filteredEmployees, 'filtered_employee_directory.csv')}
                  className="px-3 py-2 bg-slate-700/80 hover:bg-slate-700 text-slate-200 border border-slate-600/60 rounded-lg text-xs font-medium transition flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" /> Export All
                </button>

                <button
                  onClick={handleOpenAddModal}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition shadow-md shadow-indigo-600/20 flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" /> Add Record
                </button>
              </div>

            </div>

            {/* Employee Records Table */}
            {}
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-900/60 text-slate-400 border-b border-slate-700/60 font-semibold uppercase tracking-wider">
                      <th className="p-3.5 w-10 text-center">
                        <input
                          type="checkbox"
                          checked={selectedEmployees.length === filteredEmployees.length && filteredEmployees.length > 0}
                          onChange={handleSelectAll}
                          className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-0"
                        />
                      </th>
                      <th className="p-3.5">Employee</th>
                      <th className="p-3.5">Department & Role</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Attendance</th>
                      <th className="p-3.5">Salary</th>
                      <th className="p-3.5">Performance</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50">
                    {filteredEmployees.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="p-8 text-center text-slate-400">
                          <AlertCircle className="w-8 h-8 mx-auto mb-2 text-slate-500" />
                          No employee records matched your search filter criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredEmployees.map((emp) => {
                        const isChecked = selectedEmployees.includes(emp.id);
                        return (
                          <tr key={emp.id} className={`hover:bg-slate-700/30 transition ${isChecked ? 'bg-indigo-900/10' : ''}`}>
                            <td className="p-3.5 text-center">
                              <input
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => handleSelectOne(emp.id)}
                                className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-0"
                              />
                            </td>
                            <td className="p-3.5">
                              <div className="flex items-center gap-3">
                                <img src={emp.avatar} alt={emp.name} className="w-9 h-9 rounded-full object-cover border border-slate-600" />
                                <div>
                                  <p className="font-semibold text-slate-200">{emp.name}</p>
                                  <p className="text-[11px] text-slate-400">{emp.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5">
                              <p className="font-medium text-slate-300">{emp.role}</p>
                              <p className="text-[11px] text-indigo-400">{emp.department}</p>
                            </td>
                            <td className="p-3.5">
                              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                emp.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                emp.status === 'On Leave' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              }`}>
                                {emp.status}
                              </span>
                            </td>
                            <td className="p-3.5">
                              <span className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                                emp.attendance === 'Present' ? 'text-emerald-400' :
                                emp.attendance === 'Remote' ? 'text-indigo-400' :
                                emp.attendance === 'Late' ? 'text-amber-400' : 'text-slate-400'
                              }`}>
                                <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                {emp.attendance}
                              </span>
                            </td>
                            <td className="p-3.5 font-mono text-slate-300">
                              ${emp.salary.toLocaleString()}
                            </td>
                            <td className="p-3.5">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-slate-200">{emp.performance}</span>
                                <div className="w-12 bg-slate-700 h-1.5 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-indigo-500 h-full rounded-full" 
                                    style={{ width: `${(emp.performance / 5) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  onClick={() => handleOpenViewModal(emp)}
                                  className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-slate-700 rounded transition"
                                  title="View Record Details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleOpenEditModal(emp)}
                                  className="p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 rounded transition"
                                  title="Edit Record"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteSingle(emp)}
                                  className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700 rounded transition"
                                  title="Delete Record"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {/* Table Footer */}
              <div className="p-3.5 bg-slate-900/60 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                <span>Showing {filteredEmployees.length} of {employees.length} records</span>
                <span>System architecture: React Client State + CSV/PDF Exporter</span>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: ATTENDANCE TRACKING */}
        {}
        {activeTab === 'attendance' && (
          <div className="space-y-6">
            
            {/* Daily Clock-In/Out Quick Widget */}
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white">Daily Attendance Control</h3>
                <p className="text-xs text-slate-400">Log employee attendance status or simulate clock-in time</p>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => showToast('Simulated Clock-In recorded at ' + new Date().toLocaleTimeString())}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-md shadow-emerald-600/20 transition flex items-center gap-2"
                >
                  <Clock className="w-4 h-4" /> Quick Clock-In Today
                </button>

                <button 
                  onClick={() => exportToCSV(employees, 'daily_attendance_log.csv')}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-medium transition flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Export Daily Attendance
                </button>
              </div>
            </div>

            {/* Attendance Matrix */}
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5">
              <h4 className="text-sm font-semibold text-white mb-4">Today's Attendance Overview ({new Date().toLocaleDateString()})</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {employees.map(emp => (
                  <div key={emp.id} className="bg-slate-900/60 border border-slate-700/50 p-4 rounded-xl flex flex-col justify-between">
                    <div className="flex items-center gap-3 mb-3">
                      <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full object-cover border border-slate-600" />
                      <div>
                        <h5 className="text-xs font-semibold text-white">{emp.name}</h5>
                        <p className="text-[10px] text-slate-400">{emp.department}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                      <span className="text-[11px] text-slate-400">Status:</span>
                      <select
                        value={emp.attendance}
                        onChange={(e) => {
                          const newAtt = e.target.value;
                          setEmployees(employees.map(item => item.id === emp.id ? { ...item, attendance: newAtt } : item));
                          showToast(`Updated ${emp.name}'s attendance to ${newAtt}`);
                        }}
                        className="bg-slate-800 border border-slate-700 text-xs text-indigo-300 rounded px-2 py-1 focus:outline-none"
                      >
                        <option value="Present">Present</option>
                        <option value="Remote">Remote</option>
                        <option value="Late">Late</option>
                        <option value="Absent">Absent</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: REPORTS & EXPORTS */}
        {}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-2">Automated HR Report Generator</h3>
              <p className="text-xs text-slate-400 mb-6">Generate ready-to-print PDF or Excel/CSV datasets for management audits.</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-slate-900/80 border border-slate-700 p-5 rounded-xl space-y-3">
                  <div className="p-2.5 bg-indigo-500/10 text-indigo-400 rounded-lg w-fit">
                    <FileSpreadsheet className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">Full Employee Directory</h4>
                  <p className="text-xs text-slate-400">Complete list of active and inactive staff including salary and hire dates.</p>
                  <div className="pt-2 flex gap-2">
                    <button 
                      onClick={() => exportToCSV(employees, 'full_employee_directory.csv')}
                      className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition"
                    >
                      Download CSV
                    </button>
                    <button 
                      onClick={() => setIsReportModalOpen(true)}
                      className="py-2 px-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-medium transition"
                      title="Preview PDF"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-700 p-5 rounded-xl space-y-3">
                  <div className="p-2.5 bg-emerald-500/10 text-emerald-400 rounded-lg w-fit">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">Payroll & Compensation Audit</h4>
                  <p className="text-xs text-slate-400">Department-wise salary breakdown and total compensation commitments.</p>
                  <div className="pt-2 flex gap-2">
                    <button 
                      onClick={() => exportToCSV(employees, 'payroll_report.csv')}
                      className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold transition"
                    >
                      Download CSV
                    </button>
                    <button 
                      onClick={() => setIsReportModalOpen(true)}
                      className="py-2 px-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-medium transition"
                      title="Preview PDF"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-700 p-5 rounded-xl space-y-3">
                  <div className="p-2.5 bg-purple-500/10 text-purple-400 rounded-lg w-fit">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-semibold text-white">Performance Score Summary</h4>
                  <p className="text-xs text-slate-400">Ratings, employee evaluation history, and department score averages.</p>
                  <div className="pt-2 flex gap-2">
                    <button 
                      onClick={() => exportToCSV(employees, 'performance_ratings.csv')}
                      className="flex-1 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold transition"
                    >
                      Download CSV
                    </button>
                    <button 
                      onClick={() => setIsReportModalOpen(true)}
                      className="py-2 px-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-xs font-medium transition"
                      title="Preview PDF"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* TAB 5: PERFORMANCE METRICS */}
        {}
        {activeTab === 'performance' && (
          <div className="space-y-6">
            <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5">
              <h3 className="text-base font-bold text-white mb-1">Top Performing Team Members</h3>
              <p className="text-xs text-slate-400 mb-4">Employees rated above 4.5 star performance metric</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {employees.filter(e => e.performance >= 4.5).map(emp => (
                  <div key={emp.id} className="bg-slate-900/60 border border-indigo-500/30 p-4 rounded-xl flex items-center gap-4">
                    <img src={emp.avatar} alt={emp.name} className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">{emp.name}</h4>
                      <p className="text-xs text-indigo-400">{emp.role}</p>
                      <div className="flex items-center gap-1 mt-1 text-amber-400 text-xs font-bold">
                        ★ {emp.performance} / 5.0 Rating
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* MODAL 1: ADD EMPLOYEE MODAL */}
      {}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h3 className="text-lg font-bold text-white">Create New Employee Record</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleCreateEmployee} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Employee ID</label>
                  <input type="text" value={formData.id} disabled className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-500 font-mono" />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Full Name *</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                    placeholder="e.g. John Doe"
                  />
                  {errors.name && <p className="text-rose-400 text-[10px] mt-1">{errors.name}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={e => setFormData({ ...formData, email: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                    placeholder="john@company.com"
                  />
                  {errors.email && <p className="text-rose-400 text-[10px] mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Phone Number *</label>
                  <input 
                    type="text" 
                    value={formData.phone} 
                    onChange={e => setFormData({ ...formData, phone: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                    placeholder="+1 (555) 000-0000"
                  />
                  {errors.phone && <p className="text-rose-400 text-[10px] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Department</label>
                  <select 
                    value={formData.department} 
                    onChange={e => setFormData({ ...formData, department: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500"
                  >
                    {DEPARTMENTS.filter(d => d !== 'All').map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Job Title / Role *</label>
                  <input 
                    type="text" 
                    value={formData.role} 
                    onChange={e => setFormData({ ...formData, role: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                    placeholder="e.g. Software Engineer"
                  />
                  {errors.role && <p className="text-rose-400 text-[10px] mt-1">{errors.role}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Annual Salary ($) *</label>
                  <input 
                    type="number" 
                    value={formData.salary} 
                    onChange={e => setFormData({ ...formData, salary: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                  />
                  {errors.salary && <p className="text-rose-400 text-[10px] mt-1">{errors.salary}</p>}
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Joining Date *</label>
                  <input 
                    type="date" 
                    value={formData.hireDate} 
                    onChange={e => setFormData({ ...formData, hireDate: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                  />
                  {errors.hireDate && <p className="text-rose-400 text-[10px] mt-1">{errors.hireDate}</p>}
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Performance Score Rating (1.0 - 5.0)</label>
                <input 
                  type="number" 
                  step="0.1" 
                  min="1" 
                  max="5" 
                  value={formData.performance} 
                  onChange={e => setFormData({ ...formData, performance: e.target.value })} 
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-700">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg font-medium">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold shadow-md shadow-indigo-600/30">Save Employee</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: EDIT EMPLOYEE MODAL */}
      {}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-700 pb-3">
              <h3 className="text-lg font-bold text-white">Edit Record: {formData.name}</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleUpdateEmployee} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Employee ID</label>
                  <input type="text" value={formData.id} disabled className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-slate-500 font-mono" />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Full Name *</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                  />
                  {errors.name && <p className="text-rose-400 text-[10px] mt-1">{errors.name}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Email *</label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={e => setFormData({ ...formData, email: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Department</label>
                  <select 
                    value={formData.department} 
                    onChange={e => setFormData({ ...formData, department: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500"
                  >
                    {DEPARTMENTS.filter(d => d !== 'All').map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Role Title</label>
                  <input 
                    type="text" 
                    value={formData.role} 
                    onChange={e => setFormData({ ...formData, role: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Employment Status</label>
                  <select 
                    value={formData.status} 
                    onChange={e => setFormData({ ...formData, status: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500"
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Annual Salary ($)</label>
                  <input 
                    type="number" 
                    value={formData.salary} 
                    onChange={e => setFormData({ ...formData, salary: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-medium mb-1">Performance Score</label>
                  <input 
                    type="number" 
                    step="0.1"
                    value={formData.performance} 
                    onChange={e => setFormData({ ...formData, performance: e.target.value })} 
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-white focus:border-indigo-500" 
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-700">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg font-medium">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold">Update Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: VIEW EMPLOYEE DETAILS MODAL */}
      {}
      {isViewModalOpen && currentEmployee && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <img src={currentEmployee.avatar} alt={currentEmployee.name} className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500" />
                <div>
                  <h3 className="text-base font-bold text-white">{currentEmployee.name}</h3>
                  <p className="text-xs text-indigo-400 font-medium">{currentEmployee.role}</p>
                  <p className="text-[11px] text-slate-400">{currentEmployee.id}</p>
                </div>
              </div>
              <button onClick={() => setIsViewModalOpen(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            <div className="bg-slate-900/60 p-4 rounded-xl space-y-2 text-xs border border-slate-700/50">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Department:</span>
                <span className="text-slate-200 font-medium">{currentEmployee.department}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Email:</span>
                <span className="text-slate-200 font-medium">{currentEmployee.email}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Phone:</span>
                <span className="text-slate-200 font-medium">{currentEmployee.phone}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Hire Date:</span>
                <span className="text-slate-200 font-medium">{currentEmployee.hireDate}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Salary:</span>
                <span className="text-emerald-400 font-mono font-semibold">${currentEmployee.salary.toLocaleString()}/yr</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Performance Score:</span>
                <span className="text-amber-400 font-bold">★ {currentEmployee.performance} / 5.0</span>
              </div>
            </div>

            {currentEmployee.notes && (
              <div className="text-xs bg-slate-900/40 p-3 rounded-lg border border-slate-800 text-slate-300">
                <span className="font-semibold text-slate-400 block mb-1">HR Notes:</span>
                {currentEmployee.notes}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => { setIsViewModalOpen(false); handleOpenEditModal(currentEmployee); }} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5">
                <Edit3 className="w-3.5 h-3.5" /> Edit Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: CONFIRM DELETE MODAL */}
      {}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-sm w-full p-6 shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">Confirm Record Deletion</h3>
            <p className="text-xs text-slate-400">
              {currentEmployee ? (
                <>Are you sure you want to permanently delete record <strong className="text-slate-200">{currentEmployee.name}</strong>?</>
              ) : (
                <>Are you sure you want to delete <strong className="text-slate-200">{selectedEmployees.length} selected employees</strong>?</>
              )}
            </p>

            <div className="flex justify-center gap-2 pt-2">
              <button onClick={() => setIsDeleteModalOpen(false)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-medium rounded-lg">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold rounded-lg shadow-md shadow-rose-600/30">Delete Permanently</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: PRINT/PDF REPORT GENERATOR PREVIEW */}
      {}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-700 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Printer className="w-5 h-5 text-indigo-400" /> Executive PDF Summary Report Preview
              </h3>
              <button onClick={() => setIsReportModalOpen(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
            </div>

            {/* Printable Content Frame */}
            <div className="bg-white text-slate-900 p-6 rounded-xl space-y-4 font-sans text-xs">
              <div className="flex justify-between items-start border-b border-slate-200 pb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">EmpPulse Corporate HR Report</h2>
                  <p className="text-slate-500">Official Personnel & Department Analytics</p>
                </div>
                <div className="text-right text-slate-500 text-[10px]">
                  <p>Date Generated: {new Date().toLocaleDateString()}</p>
                  <p>Prepared by: {currentUser.name}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-3 rounded-lg text-center font-semibold">
                <div>Total Personnel: {stats.total}</div>
                <div>Monthly Payroll: ${(stats.totalPayroll/12).toLocaleString('en-US', {maximumFractionDigits:0})}</div>
                <div>Avg Rating: {stats.avgPerformance} / 5.0</div>
              </div>

              <table className="w-full text-left border-collapse mt-2">
                <thead>
                  <tr className="border-b-2 border-slate-300 text-slate-700 uppercase text-[10px]">
                    <th className="py-2">ID</th>
                    <th className="py-2">Name</th>
                    <th className="py-2">Department</th>
                    <th className="py-2">Role</th>
                    <th className="py-2 text-right">Salary</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-[11px]">
                  {employees.map(e => (
                    <tr key={e.id}>
                      <td className="py-1.5 font-mono">{e.id}</td>
                      <td className="py-1.5 font-medium">{e.name}</td>
                      <td className="py-1.5">{e.department}</td>
                      <td className="py-1.5">{e.role}</td>
                      <td className="py-1.5 text-right font-mono">${e.salary.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="text-[10px] text-slate-400 text-center pt-4 border-t border-slate-200">
                Confidential - Internal HR Management Records Only
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button onClick={() => window.print()} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg flex items-center gap-2">
                <Printer className="w-4 h-4" /> Print or Save as PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        EmpPulse Digital HR Management System • Built with React & Tailwind CSS
      </footer>
    </div>
  );
}