import React, { useState, useEffect } from 'react';
import { 
  Users, DollarSign, BookOpen, AlertTriangle, Check, ShieldCheck, 
  Plus, Edit, Eye, Filter, Trash, Calendar, Phone, Mail, 
  MapPin, CheckSquare, Square, FileText, Send, Landmark, 
  TrendingUp, Activity, Award, ArrowUpRight, Search, Lock, X,
  Download, Shield, Globe
} from 'lucide-react';
import { Language, Formation } from '../types';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { getSupabase } from '../lib/supabase';
import AdminCMSView from './AdminCMSView';

interface Payment {
  id: string;
  date: string;
  amount: number;
  method: 'cash' | 'ccp' | 'transfer';
  label: string;
}

interface Student {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  birthDate: string;
  selectedCourseId: string;
  registrationType: 'online' | 'walk-in';
  status: 'pending' | 'approved' | 'rejected' | 'waitlist';
  docs: {
    birthCert: boolean;
    schoolCert: boolean;
    idCopy: boolean;
    medicalCert: boolean;
    photos: boolean;
  };
  totalDue: number;
  totalPaid: number;
  payments: Payment[];
  createdAt: string;
}

interface AdminViewProps {
  language: Language;
  userRole: 'admin' | 'sub_admin';
  setUserRole: React.Dispatch<React.SetStateAction<'admin' | 'sub_admin'>>;
  formations: Formation[];
  setFormations: React.Dispatch<React.SetStateAction<Formation[]>>;
}

// Seed Initial Data
const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-1779633099352',
    fullName: 'Messaoudene Lounis',
    phone: '0783800468',
    email: 'lounismsdn@gmail.com',
    birthDate: '2000-08-15',
    selectedCourseId: 'cap-cuisine-hoteliere',
    registrationType: 'online',
    status: 'approved',
    docs: {
      birthCert: true,
      schoolCert: true,
      idCopy: true,
      medicalCert: true,
      photos: true,
    },
    totalDue: 45000,
    totalPaid: 2000,
    payments: [
      { id: 'pay-5a', date: '2026-05-24', amount: 2000, method: 'cash', label: 'Frais d’inscription (2000 DA)' }
    ],
    createdAt: '2026-05-24T15:33:00Z'
  },
  {
    id: 'std-1',
    fullName: 'Amina Belkacem',
    phone: '0542 123456',
    email: 'amina.b@gmail.com',
    birthDate: '2001-05-14',
    selectedCourseId: 'cap-patisserie',
    registrationType: 'walk-in',
    status: 'approved',
    docs: {
      birthCert: true,
      schoolCert: true,
      idCopy: true,
      medicalCert: true,
      photos: true,
    },
    totalDue: 45000,
    totalPaid: 20000, // 2000 registration + 18000 tranche 1
    payments: [
      { id: 'pay-1a', date: '2026-05-10', amount: 2000, method: 'cash', label: 'Frais d’inscription (2000 DA)' },
      { id: 'pay-1b', date: '2026-05-10', amount: 18000, method: 'ccp', label: 'Versement Tranche 1' }
    ],
    createdAt: '2026-05-10T09:30:00Z'
  },
  {
    id: 'std-2',
    fullName: 'Rayane Meziani',
    phone: '0697 998877',
    email: 'rayane.mez@hotmail.com',
    birthDate: '1998-11-20',
    selectedCourseId: 'cap-cuisine-hoteliere',
    registrationType: 'online',
    status: 'approved',
    docs: {
      birthCert: true,
      schoolCert: true,
      idCopy: true,
      medicalCert: true,
      photos: true,
    },
    totalDue: 60000,
    totalPaid: 60000, // fully paid
    payments: [
      { id: 'pay-2a', date: '2026-05-01', amount: 2000, method: 'cash', label: 'Frais d’inscription (2000 DA)' },
      { id: 'pay-2b', date: '2026-05-02', amount: 58000, method: 'transfer', label: 'Versement Intégral' }
    ],
    createdAt: '2026-05-01T14:15:00Z'
  },
  {
    id: 'std-3',
    fullName: 'Kenza Hammou',
    phone: '0797 445566',
    email: 'kenza.hammou@yahoo.com',
    birthDate: '2003-02-10',
    selectedCourseId: 'cap-reception',
    registrationType: 'online',
    status: 'pending',
    docs: {
      birthCert: false,
      schoolCert: false,
      idCopy: true,
      medicalCert: false,
      photos: false,
    },
    totalDue: 45000,
    totalPaid: 2000, // unpaid except registration fee
    payments: [
      { id: 'pay-3a', date: '2026-05-20', amount: 2000, method: 'cash', label: 'Frais d’inscription (2000 DA)' }
    ],
    createdAt: '2026-05-20T11:00:00Z'
  },
  {
    id: 'std-4',
    fullName: 'Sofiane Bouiche',
    phone: '0552 887766',
    email: 'sofiane.bouiche@gmail.com',
    birthDate: '1995-07-28',
    selectedCourseId: 'pizzaiolo',
    registrationType: 'walk-in',
    status: 'approved',
    docs: {
      birthCert: true,
      schoolCert: false,
      idCopy: true,
      medicalCert: true,
      photos: true,
    },
    totalDue: 30000,
    totalPaid: 15000,
    payments: [
      { id: 'pay-4a', date: '2026-05-15', amount: 2000, method: 'cash', label: 'Frais d’inscription (2000 DA)' },
      { id: 'pay-4b', date: '2026-05-15', amount: 13000, method: 'cash', label: 'Versement Tranche 1' }
    ],
    createdAt: '2026-05-15T10:00:00Z'
  }
];

export default function AdminView({ language, userRole, setUserRole, formations, setFormations }: AdminViewProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  // Local state persistence
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('iliade_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [courseSeating, setCourseSeating] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem('iliade_course_seating');
    return saved ? JSON.parse(saved) : {
      'cap-cuisine-hoteliere': 25,
      'cap-patisserie': 20,
      'cap-reception': 15,
      'chef-de-rang': 15,
      'pizzaiolo': 10,
      'viennoiserie': 12,
      'chocolaterie': 10,
    };
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'roster' | 'walkin' | 'courses' | 'finances' | 'cms'>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [courseFilter, setCourseFilter] = useState<string>('all');
  const [paymentFilter, setPaymentFilter] = useState<'all' | 'cash' | 'ccp' | 'transfer'>('all');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Form states for new walk-in student
  const [newWalkIn, setNewWalkIn] = useState({
    fullName: '',
    phone: '',
    email: '',
    birthDate: '',
    selectedCourseId: formations[0]?.id || '',
    totalDue: formations[0]?.price !== undefined && formations[0]?.price !== null ? formations[0].price : 45000,
    initialPaid: 2000,
    paymentMethod: 'cash' as 'cash' | 'ccp' | 'transfer',
    docs: {
      birthCert: false,
      schoolCert: false,
      idCopy: false,
      medicalCert: false,
      photos: false,
    }
  });

  // Automatically sync state to localStorage
  useEffect(() => {
    localStorage.setItem('iliade_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('iliade_course_seating', JSON.stringify(courseSeating));
  }, [courseSeating]);

  // Hook up Supabase Auth & Role Detection
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    const fetchRoleAndAuth = async (user: any) => {
      if (!user) {
        setIsAuthenticated(false);
        return;
      }
      setIsAuthenticated(true);
      
      // A. Check user metadata: user.app_metadata.role
      if (user.app_metadata?.role === 'sub_admin' || user.app_metadata?.role === 'admin') {
        setUserRole(user.app_metadata.role);
        return;
      }
      
      // B. Check profiles table: select('role').eq('id', user.id).single()
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        if (data && !error) {
          if (data.role === 'admin' || data.role === 'sub_admin') {
            setUserRole(data.role);
          }
        }
      } catch (err) {
        console.warn('Could not read role from Supabase profiles table, falling back:', err);
      }
    };

    // Initial check
    supabase.auth.getUser().then(({ data: { user } }: any) => {
      if (user) fetchRoleAndAuth(user);
    });

    // Listen to changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: string, session: any) => {
        fetchRoleAndAuth(session?.user || null);
      }
    );

    return () => {
      subscription?.unsubscribe();
    };
  }, [setUserRole]);

  // Fetch registrations from Supabase when connected
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    async function fetchRegistrations() {
      try {
        const { data: dbRegs, error: regError } = await supabase
          .from('registrations')
          .select('*');
        if (regError) throw regError;

        const { data: dbBillings, error: billError } = await supabase
          .from('billing_ledgers')
          .select('*');
        if (billError) throw billError;

        if (dbRegs) {
          setStudents((prev: Student[]) => {
            const mapped: Student[] = dbRegs.map((dbRow: any) => {
              const ledger = dbBillings?.find((b: any) => b.registration_id === dbRow.id) || {};
              const totalPaid = ledger.total_paid ? Number(ledger.total_paid) : 0;
              const totalDue = ledger.total_due !== undefined && ledger.total_due !== null ? Number(ledger.total_due) : 45000;
              
              // Reconstruct payments array
              const paymentsList: Payment[] = [];
              if (totalPaid > 0) {
                const regFee = Math.min(2000, totalPaid);
                paymentsList.push({
                  id: `pay-fee-${dbRow.id}`,
                  date: dbRow.created_at ? dbRow.created_at.split('T')[0] : new Date().toISOString().split('T')[0],
                  amount: regFee,
                  method: ledger.payment_method || 'cash',
                  label: 'Frais d’inscription (2000 DA)'
                });
                
                if (totalPaid > 2000) {
                  paymentsList.push({
                    id: `pay-t1-${dbRow.id}`,
                    date: ledger.last_updated ? ledger.last_updated.split('T')[0] : new Date().toISOString().split('T')[0],
                    amount: totalPaid - 2000,
                    method: ledger.payment_method || 'cash',
                    label: 'Versement Tranche'
                  });
                }
              }

              // Look for local storage state to preserve document photos checkbox
              const localMatch = prev.find((p: Student) => p.id === dbRow.id);

              return {
                id: dbRow.id,
                fullName: dbRow.full_name,
                phone: dbRow.phone,
                email: dbRow.email || '',
                birthDate: dbRow.birthdate || '',
                selectedCourseId: dbRow.selected_course_id || '',
                registrationType: dbRow.registration_type as 'online' | 'walk-in',
                status: dbRow.status as 'pending' | 'approved' | 'rejected' | 'waitlist',
                docs: {
                  birthCert: !!dbRow.has_birth_cert,
                  schoolCert: !!dbRow.has_school_cert,
                  idCopy: !!dbRow.has_id_copy,
                  medicalCert: !!dbRow.has_medical_certs,
                  photos: localMatch ? localMatch.docs.photos : false
                },
                totalDue,
                totalPaid,
                payments: paymentsList,
                createdAt: dbRow.created_at || new Date().toISOString()
              };
            });

            // Merge in any students that only exist in local state
            const localOnly = prev.filter((p: Student) => !mapped.some((m: Student) => m.id === p.id));
            return [...mapped, ...localOnly];
          });
        }
      } catch (err) {
        console.error('Error fetching registrations from Supabase:', err);
      }
    }

    fetchRegistrations();
  }, []);

  // Support manual URL or hash based query parameters (e.g., ?tab=finances or #finances)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam === 'finances') {
      setActiveTab('finances');
    }

    const handleHash = () => {
      if (window.location.hash === '#finances') {
        setActiveTab('finances');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedUser = username.toLowerCase();
    
    const supabase = getSupabase();
    if (!supabase) {
      if (normalizedUser === 'admin' && password === 'iliade2025') {
        setIsAuthenticated(true);
        setUserRole('admin');
        setLoginError('');
      } else if (normalizedUser === 'sub_admin' && password === 'iliade2025') {
        setIsAuthenticated(true);
        setUserRole('sub_admin');
        setLoginError('');
      } else {
        setLoginError(
          language === 'ar' 
            ? 'اسم المستخدم أو كلمة المرور غير صحيحة.' 
            : 'Identifiants invalides (Utilisez admin / iliade2025 ou sub_admin / iliade2025).'
        );
      }
      return;
    }

    const email = normalizedUser.includes('@') ? normalizedUser : `${normalizedUser}@iliade.dz`;
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setLoginError(
        language === 'ar'
          ? `فشل تسجيل الدخول: ${error.message}`
          : `Échec de connexion: ${error.message}`
      );
    } else {
      setLoginError('');
    }
  };

  const handleAddWalkIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWalkIn.fullName || !newWalkIn.phone) {
      alert(language === 'ar' ? 'يرجى وضع معلومات الاسم والهاتف.' : 'Nom et téléphone requis.');
      return;
    }

    const isSub = userRole === 'sub_admin';

    const firstPayment: Payment[] = isSub ? [] : [
      {
        id: `pay-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        amount: Number(newWalkIn.initialPaid),
        method: newWalkIn.paymentMethod,
        label: `Versement d’inscription (${newWalkIn.initialPaid} DA)`
      }
    ];

    const newStudent: Student = {
      id: `std-${Date.now()}`,
      fullName: newWalkIn.fullName,
      phone: newWalkIn.phone,
      email: newWalkIn.email,
      birthDate: newWalkIn.birthDate,
      selectedCourseId: newWalkIn.selectedCourseId,
      registrationType: 'walk-in',
      status: 'approved',
      docs: { ...newWalkIn.docs },
      totalDue: isSub ? (formations.find(f => f.id === newWalkIn.selectedCourseId)?.price ?? 45000) : Number(newWalkIn.totalDue),
      totalPaid: isSub ? 0 : Number(newWalkIn.initialPaid),
      payments: firstPayment,
      createdAt: new Date().toISOString()
    };

    // Perform Supabase inserts if connected
    const supabase = getSupabase();
    if (supabase) {
      supabase.from('registrations').insert({
        id: newStudent.id,
        full_name: newStudent.fullName,
        phone: newStudent.phone,
        email: newStudent.email,
        selected_course_id: newStudent.selectedCourseId,
        birthdate: newStudent.birthDate,
        registration_type: 'walk-in',
        status: newStudent.status,
        has_birth_cert: newStudent.docs.birthCert,
        has_school_cert: newStudent.docs.schoolCert,
        has_id_copy: newStudent.docs.idCopy,
        has_medical_certs: newStudent.docs.medicalCert,
        has_police_clearance: false,
        has_residence_cert: false,
        created_at: newStudent.createdAt
      }).then(({ error }: any) => {
        if (error) console.error("Error inserting registration value to Supabase:", error);
      });

      supabase.from('billing_ledgers').insert({
        registration_id: newStudent.id,
        total_due: newStudent.totalDue,
        total_paid: newStudent.totalPaid,
        registration_fee_paid: isSub ? false : true,
        tranche_1_paid: isSub ? false : (newStudent.totalPaid > 2000),
        tranche_2_paid: false,
        tranche_3_paid: false,
        payment_method: isSub ? null : newStudent.payments[0]?.method || 'cash',
        last_updated: new Date().toISOString()
      }).then(({ error }: any) => {
        if (error) console.error("Error inserting billing ledger to Supabase:", error);
      });
    }

    setStudents([newStudent, ...students]);
    alert(language === 'ar' ? 'تم تسجيل الطالب بنجاح وإيداعه في القائمة.' : 'Étudiant enregistré avec succès !');
    
    // Reset form
    setNewWalkIn({
      fullName: '',
      phone: '',
      email: '',
      birthDate: '',
      selectedCourseId: formations[0]?.id || '',
      totalDue: 45000,
      initialPaid: 2000,
      paymentMethod: 'cash',
      docs: {
        birthCert: false,
        schoolCert: false,
        idCopy: false,
        medicalCert: false,
        photos: false,
      }
    });
    setActiveTab('roster');
  };

  const toggleDocument = (studentId: string, docKey: keyof Student['docs']) => {
    let nextValue = false;
    setStudents((prev: Student[]) => prev.map((std: Student) => {
      if (std.id === studentId) {
        nextValue = !std.docs[docKey];
        return {
          ...std,
          docs: {
            ...std.docs,
            [docKey]: nextValue
          }
        };
      }
      return std;
    }));

    const dbColumnMap: Record<string, string> = {
      birthCert: 'has_birth_cert',
      schoolCert: 'has_school_cert',
      idCopy: 'has_id_copy',
      medicalCert: 'has_medical_certs'
    };

    const dbCol = dbColumnMap[docKey];
    if (dbCol) {
      const supabase = getSupabase();
      if (supabase) {
        supabase.from('registrations').update({
          [dbCol]: nextValue
        }).eq('id', studentId).then(({ error }: any) => {
          if (error) console.error(`Error updating document ${docKey} on Supabase:`, error);
        });
      }
    }
  };

  const handleUpdateStatus = (studentId: string, status: Student['status']) => {
    setStudents((prev: Student[]) => prev.map((std: Student) => {
      if (std.id === studentId) {
        return { ...std, status };
      }
      return std;
    }));

    const supabase = getSupabase();
    if (supabase) {
      supabase.from('registrations').update({
        status
      }).eq('id', studentId).then(({ error }: any) => {
        if (error) console.error("Error updating status on Supabase:", error);
      });
    }
  };

  const handleDeleteStudent = (studentId: string) => {
    if (confirm(language === 'ar' ? 'هل أنت متأكد من حذف هذا السجل؟' : 'Confirmer la suppression de cet étudiant ?')) {
      setStudents((prev: Student[]) => prev.filter((std: Student) => std.id !== studentId));

      const supabase = getSupabase();
      if (supabase) {
        supabase.from('registrations').delete().eq('id', studentId).then(({ error }: any) => {
          if (error) console.error("Error deleting registration from Supabase:", error);
        });
      }
    }
  };

  // Log new payment for a student
  const [newPayAmount, setNewPayAmount] = useState<number>(5000);
  const [newPayMethod, setNewPayMethod] = useState<'cash' | 'ccp' | 'transfer'>('cash');
  const [newPayLabel, setNewPayLabel] = useState<string>('Versement Tranche');

  const handleAddPayment = (studentId: string) => {
    let finalPaid = 0;
    let finalDue = 45000;
    setStudents((prev: Student[]) => prev.map((std: Student) => {
      if (std.id === studentId) {
        const nextPaid = std.totalPaid + newPayAmount;
        finalPaid = nextPaid > std.totalDue ? std.totalDue : nextPaid;
        finalDue = std.totalDue;
        const newPayment: Payment = {
          id: `pay-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          amount: newPayAmount,
          method: newPayMethod,
          label: newPayLabel || 'Versement Tranche'
        };
        return {
          ...std,
          totalPaid: finalPaid,
          payments: [...std.payments, newPayment]
        };
      }
      return std;
    }));

    const supabase = getSupabase();
    if (supabase) {
      supabase.from('billing_ledgers').upsert({
        registration_id: studentId,
        total_due: finalDue,
        total_paid: finalPaid,
        registration_fee_paid: finalPaid >= 2000,
        tranche_1_paid: finalPaid > 2000,
        payment_method: newPayMethod,
        last_updated: new Date().toISOString()
      }).then(({ error }: any) => {
        if (error) console.error("Error updating billing ledger on Supabase:", error);
      });
    }

    alert(language === 'ar' ? 'تم قيد الدفعة بنجاح' : 'Versement enregistré avec succès !');
  };

  const handleUpdateSeatCapacity = (courseId: string, capacity: number) => {
    setCourseSeating(prev => ({
      ...prev,
      [courseId]: capacity
    }));
  };

  // Analytics helper functions
  const totalStudentsCount = students.length;
  const pendingStudentsCount = students.filter(s => s.status === 'pending').length;
  const approvedStudentsCount = students.filter(s => s.status === 'approved').length;

  // Accounting analytics
  const totalExpectedRevenue = students.reduce((sum, s) => sum + s.totalDue, 0);
  const totalCollectedRevenue = students.reduce((sum, s) => sum + s.totalPaid, 0);
  const pendingTranchesTotal = totalExpectedRevenue - totalCollectedRevenue;

  // Payments log split-up
  const allPayments = students.flatMap(s => s.payments.map(p => ({ ...p, studentName: s.fullName })));
  const filteredPaymentsList = allPayments.filter(p => paymentFilter === 'all' || p.method === paymentFilter);
  const filteredPaymentsSum = filteredPaymentsList.reduce((sum, p) => sum + p.amount, 0);

  // Installment alert lists (Students with totalPaid < totalDue and enrollment status = approved)
  const studentsWithDueTranches = students.filter(s => s.status === 'approved' && s.totalPaid < s.totalDue);

  // Send Whatsapp Alert
  const sendWhatsAppReminder = (student: Student) => {
    const dueAmount = student.totalDue - student.totalPaid;
    const isAr = language === 'ar';
    const msg = isAr 
      ? `مرحباً ${student.fullName}، نود تذكيركم من مدرسة إيلياد (بجاية) بأن القسط المتبقي من تكوينكم هو ${dueAmount} دج. يرجى التقدم لمكتب الإدارة لتسوية الوضعية. شكراً لكم.`
      : `Bonjour ${student.fullName}, l'École ILIADE (Béjaïa) vous rappelle que le montant restant à régler pour votre formation est de ${dueAmount} DA. Merci de régulariser votre tranche administrative dès que possible.`;
    
    const formattedPhone = student.phone.replace(/\s+/g, '');
    let finalPhone = formattedPhone;
    if (formattedPhone.startsWith('0')) {
      finalPhone = '213' + formattedPhone.substring(1);
    }
    const cleanUrl = `https://wa.me/${finalPhone}?text=${encodeURIComponent(msg)}`;
    window.open(cleanUrl, '_blank');
  };

  // Dynamic Course Places Left Counter
  const getSeatsRemaining = (courseId: string) => {
    const maxCapacity = courseSeating[courseId] || 20;
    const occupied = students.filter(s => s.selectedCourseId === courseId && s.status === 'approved').length;
    return Math.max(0, maxCapacity - occupied);
  };

  // Filtered roster of students
  const filteredStudents = students.filter(std => {
    const matchesSearch = std.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || std.phone.includes(searchQuery);
    const matchesCourse = courseFilter === 'all' || std.selectedCourseId === courseFilter;
    return matchesSearch && matchesCourse;
  });

  const exportRosterToPDF = () => {
    try {
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Top decorative primary header band (Dark Forest Green/Navy #064e3b)
      doc.setFillColor(6, 78, 59);
      doc.rect(10, 10, 190, 25, 'F');

      // Top brand accent line in Gold (#d97706)
      doc.setFillColor(217, 119, 6);
      doc.rect(10, 35, 190, 1.5, 'F');

      // Header Brand text - Using classic Latin encoding font Helvetica (safe and standard)
      doc.setTextColor(255, 255, 255);
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(16);
      doc.text('ECOLE ILIADE - BEJAIA', 15, 20);
      
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.text('Arts Culinaires, Patisserie de Prestige & Management Hotelier', 15, 25);
      doc.text('Agree par l\'Etat n* 2139 | Campus d\'Edimco', 15, 30);

      // Section title
      doc.setTextColor(15, 23, 42); // slate #0f172a
      doc.setFont('Helvetica', 'bold');
      doc.setFontSize(13);
      
      const filterText = courseFilter === 'all' 
        ? 'REGISTRE GENERAL DES INSCRIPTIONS' 
        : `REGISTRE PAR SPECIALITE : ${formations.find(f => f.id === courseFilter)?.title['fr'] || courseFilter}`;
      doc.text(filterText.toUpperCase(), 10, 48);

      // Metadata details
      doc.setFont('Helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105); // slate-500
      
      const currentDateStr = new Date().toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
      
      doc.text(`Date d'extraction : ${currentDateStr}`, 10, 54);
      doc.text(`Nombre d'etudiants listes : ${filteredStudents.length} candidat(s)`, 10, 59);

      // Add a clean dividing rule line
      doc.setDrawColor(226, 232, 240); // slate-200
      doc.setLineWidth(0.5);
      doc.line(10, 63, 200, 63);

      // Formulate headers & body values
      const isSubAdmin = userRole === 'sub_admin';
      const tableHeaders = isSubAdmin
        ? [['ID', 'Etudiant & Contact', 'Specialite & Formation', 'Date Inscr.', 'Statut', 'Dossier (Verification)']]
        : [['ID', 'Etudiant & Contact', 'Specialite & Formation', 'Date Inscr.', 'Statut', 'Paiements (DA)']];

      const tableBody = filteredStudents.map((std) => {
        const courseObj = formations.find(f => f.id === std.selectedCourseId);
        const courseTitle = courseObj?.title['fr'] || std.selectedCourseId;
        const regDate = new Date(std.createdAt).toLocaleDateString('fr-FR');
        
        let statusFr = 'En Attente';
        if (std.status === 'approved') statusFr = 'Approuve';
        if (std.status === 'rejected') statusFr = 'Rejete';
        if (std.status === 'waitlist') statusFr = 'Liste d\'attente';

        if (isSubAdmin) {
          const docList = [];
          if (std.docs.birthCert) docList.push('Ext. Naiss. [OK]');
          if (std.docs.schoolCert) docList.push('Cert. Scol. [OK]');
          if (std.docs.idCopy) docList.push('Copie CNI [OK]');
          if (std.docs.medicalCert) docList.push('Cert. Med. [OK]');
          if (std.docs.photos) docList.push('Photos [OK]');
          if (docList.length === 0) docList.push('Aucun doc fourni');

          return [
            std.id,
            `${std.fullName}\nTel: ${std.phone}\n${std.email || '-'}`,
            `${courseTitle}\n(${courseObj?.category || ''})`,
            regDate,
            statusFr.toUpperCase(),
            docList.join(', ')
          ];
        } else {
          const due = std.totalDue;
          const paid = std.totalPaid;
          const pct = Math.round((paid / due) * 100) || 0;
          
          return [
            std.id,
            `${std.fullName}\nTel: ${std.phone}\n${std.email || '-'}`,
            `${courseTitle}\n(${courseObj?.category || ''})`,
            regDate,
            statusFr.toUpperCase(),
            `${paid.toLocaleString()} / ${due.toLocaleString()} DA\n(${pct}%)`
          ];
        }
      });

      autoTable(doc, {
        startY: 67,
        head: tableHeaders,
        body: tableBody,
        theme: 'striped',
        headStyles: {
          fillColor: [6, 78, 59], // Navy #064e3b
          textColor: [255, 255, 255],
          fontSize: 9,
          fontStyle: 'bold',
          halign: 'left',
          valign: 'middle'
        },
        bodyStyles: {
          fontSize: 8.5,
          textColor: [11, 15, 26],
          valign: 'middle'
        },
        columnStyles: isSubAdmin ? {
          0: { cellWidth: 15 },
          1: { cellWidth: 48 },
          2: { cellWidth: 45 },
          3: { cellWidth: 20 },
          4: { cellWidth: 24, fontStyle: 'bold' },
          5: { cellWidth: 38 }
        } : {
          0: { cellWidth: 15 },
          1: { cellWidth: 48 },
          2: { cellWidth: 45 },
          3: { cellWidth: 20 },
          4: { cellWidth: 24, fontStyle: 'bold' },
          5: { cellWidth: 38, halign: 'right' }
        },
        alternateRowStyles: {
          fillColor: [248, 250, 252] // Ivory slate background
        },
        styles: {
          font: 'Helvetica',
          overflow: 'linebreak',
          cellPadding: 3
        },
        didParseCell: (data) => {
          if (data.section === 'body' && data.column.index === 4) {
            const rawVal = data.cell.raw as string;
            if (rawVal.includes('APPROUVE')) {
              data.cell.styles.textColor = [6, 78, 59]; // green
            } else if (rawVal.includes('ATTENTE')) {
              data.cell.styles.textColor = [180, 83, 9]; // amber/gold
            } else {
              data.cell.styles.textColor = [156, 163, 175]; // slate/gray
            }
          }
        }
      });

      // Page numbering & brand footer logos
      const pageCount = (doc as any).internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184); // slate-400
        
        // footer text left
        doc.text('Ecole ILIADE • Registre des inscriptions • Document officiel', 10, 287);
        // footer text right / center
        doc.text(`Page ${i} sur ${pageCount}`, 190, 287, { align: 'right' });
      }

      // Save document
      const fileName = courseFilter === 'all' 
        ? 'Registre_General_Etudiants_ILIADE.pdf' 
        : `Registre_Etudiants_${courseFilter}_ILIADE.pdf`;
      doc.save(fileName);
    } catch (error) {
      console.error('Failed to export PDF:', error);
      alert(language === 'ar' ? 'فشل تصدير سجل الطلاب' : 'Une erreur est survenue lors de l’export PDF.');
    }
  };

  // Clean Render Layout variables
  const isRtl = language === 'ar';

  if (!isAuthenticated) {
    return (
      <div className="pt-28 pb-16 min-h-[90vh] flex items-center justify-center bg-slate-50 font-sans px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="bg-navy p-6 text-white text-center">
            <Lock className="w-10 h-10 text-gold mx-auto mb-2" />
            <h2 className="text-xl font-serif font-bold tracking-wide">
              {isRtl ? 'إدارة مدرسة إيلياد' : 'Portail École ILIADE'}
            </h2>
            <p className="text-xs text-white/70 mt-1 uppercase tracking-widest font-semibold">
              {isRtl ? 'لوحة التحكم الإدارية والمالية' : 'Administration & Finances'}
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 md:p-8 flex flex-col gap-5 text-xs text-slate-700">
            {loginError && (
              <div className="p-3 bg-red-50 border-r-4 border-red-500 rounded text-red-700 font-medium">
                {loginError}
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-navy text-xs uppercase tracking-wider block">
                {isRtl ? 'اسم المستخدم' : 'Nom d’utilisateur'}
              </label>
              <input 
                type="text" 
                required
                placeholder="e.g. admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-gold rounded-xl outline-none"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-semibold text-navy text-xs uppercase tracking-wider block">
                {isRtl ? 'كلمة المرور الإدارية' : 'Mot de passe'}
              </label>
              <input 
                type="password" 
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 focus:border-gold rounded-xl outline-none"
              />
            </div>

            <button 
              type="submit"
              className="mt-2 py-3 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer text-center"
            >
              {isRtl ? 'تسجيل الدخول الآمن' : 'Se connecter'}
            </button>

            <div className="mt-4 p-3.5 bg-amber-50/50 rounded-xl border border-amber-200/50 text-[11px] text-amber-800 leading-relaxed font-sans">
              <p className="font-semibold">{isRtl ? 'بيانات التجريب الافتراضية للتقييم:' : 'Paramètres d’essai de démonstration :'}</p>
              <div className="mt-1 flex flex-col gap-1">
                <p>
                  <strong>{isRtl ? 'أدمن مالي (كامل الصلاحيات):' : 'Admin Complet (Finances/Billing) :'}</strong> <code className="bg-white px-1.5 py-0.5 rounded border">admin</code> / <code className="bg-white px-1.5 py-0.5 rounded border">iliade2025</code>
                </p>
                <p>
                  <strong>{isRtl ? 'مساعد إداري (محجوب ماليا):' : 'Sous-Admin (Bloqué Financièrement) :'}</strong> <code className="bg-white px-1.5 py-0.5 rounded border">sub_admin</code> / <code className="bg-white px-1.5 py-0.5 rounded border">iliade2025</code>
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 md:pt-28 font-sans bg-slate-50 min-h-screen text-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className={`p-3 rounded-xl text-white ${userRole === 'admin' ? 'bg-navy' : 'bg-emerald-800'}`}>
              {userRole === 'admin' ? <Users className="w-8 h-8" /> : <Shield className="w-8 h-8" />}
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest ${
                  userRole === 'admin' 
                    ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                    : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}>
                  {userRole === 'admin' 
                    ? (isRtl ? 'مدير عام مالي' : 'Admin Principal') 
                    : (isRtl ? 'مساعد إداري' : 'Sous-Administrateur')}
                </span>
                <span className="text-xs text-slate-400 font-mono">Béjaïa, Edimco Campus</span>
              </div>
              <h1 className="text-2xl font-serif font-bold text-navy mt-1">
                {isRtl ? 'بوابة إدارة التكوين والملفات' : 'Espace de Gestion École ILIADE'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAuthenticated(false)}
              className="py-1.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              {isRtl ? 'تسجيل الخروج' : 'Déconnexion'}
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="flex items-center overflow-x-auto gap-2 border-b border-slate-200 pb-px mb-8 text-xs font-semibold">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`py-3 px-5 border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'dashboard' 
                ? 'border-gold text-gold font-bold bg-gold/5' 
                : 'border-transparent text-slate-500 hover:text-navy hover:bg-slate-100/50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            {isRtl ? 'لوحة القيادة والمؤشرات' : 'Tableau de bord'}
          </button>

          <button 
            onClick={() => setActiveTab('roster')}
            className={`py-3 px-5 border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'roster' 
                ? 'border-gold text-gold font-bold bg-gold/5' 
                : 'border-transparent text-slate-500 hover:text-navy hover:bg-slate-100/50'
            }`}
          >
            <Users className="w-4 h-4" />
            {isRtl ? 'سجل الطلاب والملفات' : 'Savoir & Dossiers'}
          </button>

          <button 
            onClick={() => setActiveTab('walkin')}
            className={`py-3 px-5 border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'walkin' 
                ? 'border-gold text-gold font-bold bg-gold/5' 
                : 'border-transparent text-slate-500 hover:text-navy hover:bg-slate-100/50'
            }`}
          >
            <Plus className="w-4 h-4" />
            {isRtl ? 'تسجيل مكتبي فوري' : 'Inscription Directe (Walk-in)'}
          </button>

          <button 
            onClick={() => setActiveTab('courses')}
            className={`py-3 px-5 border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'courses' 
                ? 'border-gold text-gold font-bold bg-gold/5' 
                : 'border-transparent text-slate-500 hover:text-navy hover:bg-slate-100/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            {isRtl ? 'تسيير الأماكن والتخصصات' : 'Places & Spécialités'}
          </button>

          {/* Comptabilité / Finances Tab - Hide toggle completely for sub-admins */}
          {userRole === 'admin' && (
            <button 
              onClick={() => setActiveTab('finances')}
              className={`py-3 px-5 border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'finances' 
                  ? 'border-gold text-gold font-bold bg-gold/5' 
                  : 'border-transparent text-slate-500 hover:text-navy hover:bg-slate-100/50'
              }`}
            >
              <Landmark className="w-4 h-4" />
              {isRtl ? 'المحاسبة والمالية' : 'Comptabilité & Finances'}
            </button>
          )}

          <button 
            onClick={() => setActiveTab('cms')}
            className={`py-3 px-5 border-b-2 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'cms' 
                ? 'border-gold text-gold font-bold bg-gold/5' 
                : 'border-transparent text-slate-500 hover:text-navy hover:bg-slate-100/50'
            }`}
          >
            <Globe className="w-4 h-4" />
            {isRtl ? 'إدارة محتوى الموقع' : 'Website Content Manager'}
          </button>
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="flex flex-col gap-8 animate-fade-in">
            {/* Quick Stats Grid */}
            <div className={`grid grid-cols-1 gap-5 ${userRole === 'admin' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2'}`}>
              
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start text-slate-400">
                  <span className="text-[10px] font-bold uppercase tracking-widest">{isRtl ? 'الطلاب المسجلون' : 'Total Étudiants'}</span>
                  <div className="p-1.5 bg-navy/5 text-navy rounded-lg"><Users className="w-4 h-4" /></div>
                </div>
                <p className="text-2xl font-bold font-serif text-navy mt-2">{totalStudentsCount}</p>
                <p className="text-[10px] text-emerald-600 font-medium mt-1">✔ {approvedStudentsCount} {isRtl ? 'مؤكد ومعتمدة' : 'Validés'}</p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start text-slate-400">
                  <span className="text-[10px] font-bold uppercase tracking-widest">{isRtl ? 'طلبات قيد المراجعة' : 'Dossiers à Valider'}</span>
                  <div className="p-1.5 bg-gold/10 text-gold rounded-lg"><Activity className="w-4 h-4" /></div>
                </div>
                <p className="text-2xl font-bold font-serif text-gold mt-2">{pendingStudentsCount}</p>
                <p className="text-[10px] text-slate-500 mt-1">{isRtl ? 'ملفات عبر الإنترنت لم تفحص' : 'Inscriptions web en attente'}</p>
              </div>

              {userRole === 'admin' && (
                <>
                  <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start text-slate-400">
                      <span className="text-[10px] font-bold uppercase tracking-widest">{isRtl ? 'إجمالي المداخيل المحصلة' : 'Revenus Encaissés'}</span>
                      <div className="p-1.5 bg-emerald-50 text-emerald-800 rounded-lg"><DollarSign className="w-4 h-4" /></div>
                    </div>
                    <p className="text-2xl font-bold font-serif text-emerald-800 mt-2">{totalCollectedRevenue.toLocaleString()} DA</p>
                    <p className="text-[10px] text-emerald-600 font-medium mt-1">
                      {Math.round((totalCollectedRevenue / (totalExpectedRevenue || 1)) * 100)}% {isRtl ? 'من إجمالي الميزانية الكلية' : 'du budget prévisionnel'}
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex justify-between items-start text-slate-400">
                      <span className="text-[10px] font-bold uppercase tracking-widest">{isRtl ? 'مستحقات معلقة (أقساط المتبقية)' : 'Reste à Recouvrer'}</span>
                      <div className="p-1.5 bg-rose-50 text-rose-800 rounded-lg"><AlertTriangle className="w-4 h-4" /></div>
                    </div>
                    <p className="text-2xl font-bold font-serif text-rose-800 mt-2">{pendingTranchesTotal.toLocaleString()} DA</p>
                    <p className="text-[10px] text-amber-600 font-medium mt-1">⚠ {studentsWithDueTranches.length} {isRtl ? 'أقساط مستحقة الدفع قريباً' : 'Versement en retard alerté'}</p>
                  </div>
                </>
              )}

            </div>

            {userRole === 'admin' ? (
              /* Financial Revenue Gauges & Reminders */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Gauges & Method Split Card */}
                <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-6">
                  <h3 className="text-base font-serif font-bold text-navy border-b border-slate-100 pb-3 uppercase tracking-wide flex items-center justify-between">
                    <span>{isRtl ? 'تحليلات الميزانية وطرق التحصيل' : 'Santé Budgétaire & Modes de Règlement'}</span>
                    <Landmark className="w-4.5 h-4.5 text-gold" />
                  </h3>

                  {/* Budget Progression Bar Gauge */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500">{isRtl ? 'الموازنة المحصلة مقارنة بالمتوقعة:' : 'Taux de Recouvrement (Encaissé vs Prévisionnel)'}</span>
                      <span className="font-bold text-navy">{totalCollectedRevenue.toLocaleString()} DA / {totalExpectedRevenue.toLocaleString()} DA</span>
                    </div>
                    <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden flex shadow-inner relative justify-center items-center">
                      <div 
                        className="bg-emerald-800 h-full rounded-full transition-all duration-500 absolute left-0"
                        style={{ width: `${(totalCollectedRevenue / (totalExpectedRevenue || 1)) * 100}%` }}
                      />
                      <span className="relative z-10 text-[10px] font-bold text-white text-shadow-sm">
                        {Math.round((totalCollectedRevenue / (totalExpectedRevenue || 1)) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Payments Methods breakdown lists */}
                  <div className="mt-2 space-y-4">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-slate-700">{isRtl ? 'معاينة تذاكر الدفع والرسوم:' : 'Journal de recettes récentes'}</span>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">{isRtl ? 'تصفية بالطريقة:' : 'Filtrer par :'}</span>
                        <select 
                          value={paymentFilter}
                          onChange={(e) => setPaymentFilter(e.target.value as any)}
                          className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-[10px] font-bold outline-none"
                        >
                          <option value="all">{isRtl ? 'كل الطرق' : 'Tous'}</option>
                          <option value="cash">{isRtl ? 'نقداً (مكتب الدفع)' : 'Cash'}</option>
                          <option value="ccp">{isRtl ? 'حساب CCP بريدي' : 'CCP'}</option>
                          <option value="transfer">{isRtl ? 'تحويل بنكي' : 'Virement'}</option>
                        </select>
                      </div>
                    </div>

                    <div className="max-h-[220px] overflow-y-auto pr-1 flex flex-col gap-2">
                      {filteredPaymentsList.map((pay) => (
                        <div key={pay.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-center text-xs">
                          <div className="flex items-center gap-2.5">
                            <span className={`p-1.5 rounded-lg text-[10px] font-bold uppercase ${
                              pay.method === 'cash' ? 'bg-amber-100 text-amber-800' :
                              pay.method === 'ccp' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                            }`}>
                              {pay.method}
                            </span>
                            <div>
                              <p className="font-bold text-navy">{pay.label}</p>
                              <p className="text-[9px] text-slate-400 font-mono">{pay.date} | {pay.studentName}</p>
                            </div>
                          </div>

                          <span className="font-bold text-slate-800">
                            +{pay.amount.toLocaleString()} DA
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-2 pt-3 border-t border-slate-100 flex justify-between text-xs font-bold text-navy">
                      <span>{isRtl ? 'مجموع المقبوضات المصفاة:' : 'Total pour ce mode :'}</span>
                      <span className="text-emerald-800">{filteredPaymentsSum.toLocaleString()} DA</span>
                    </div>

                  </div>

                </div>

                {/* Installment Alerts Ledger Column */}
                <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4">
                  <div>
                    <h3 className="text-base font-serif font-bold text-navy flex items-center justify-between">
                      <span>{isRtl ? 'دفتر الإنذارات بالأقساط المتبقية' : 'Ledger Alerte Tranches'}</span>
                      <span className="text-[10px] bg-red-100 text-red-800 py-1 px-2.5 rounded-full font-bold uppercase">
                        {studentsWithDueTranches.length} {isRtl ? 'طالب مدين' : 'Retards'}
                      </span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      {isRtl 
                        ? 'الطلاب المقبولين الذين لم يستكملوا دفع التكلفة الإجمالية لدورات التكوين الخاصة بهم:' 
                        : 'Étudiants validés avec un solde restant à acquitter. Un clic permet de pré-remplir un message de rappel.'}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 max-h-[360px] overflow-y-auto pr-1 mt-2">
                    {studentsWithDueTranches.length === 0 ? (
                      <div className="text-center py-8 text-slate-400 text-xs">
                        {isRtl ? 'لا يوجد أقساط متبقية معلقة حالياً' : 'Toutes les tranches d’études sont recouvrées.'}
                      </div>
                    ) : (
                      studentsWithDueTranches.map((std) => {
                        const course = formations.find(f => f.id === std.selectedCourseId);
                        const due = std.totalDue - std.totalPaid;
                        return (
                          <div key={std.id} className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex flex-col gap-3 text-xs">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-bold text-navy">{std.fullName}</h4>
                                <p className="text-[10px] text-slate-500 line-clamp-1">{course?.title[language]}</p>
                              </div>
                              <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                                -{due.toLocaleString()} DA
                              </span>
                            </div>

                            {/* Progress slider mini */}
                            <div className="space-y-1">
                              <div className="flex justify-between text-[9px] text-slate-400">
                                <span>{isRtl ? 'المدفوع:' : 'Encaissé :'} {std.totalPaid.toLocaleString()} DA</span>
                                <span>{Math.round((std.totalPaid / std.totalDue) * 100)}%</span>
                              </div>
                              <div className="w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                                <div 
                                  className="bg-gold h-full rounded-full" 
                                  style={{ width: `${(std.totalPaid / std.totalDue) * 100}%` }}
                                />
                              </div>
                            </div>

                            <button
                              onClick={() => sendWhatsAppReminder(std)}
                              className="w-full text-center py-2 bg-[#25D366] hover:bg-[#20b855] text-white text-[11px] font-bold uppercase rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>{isRtl ? 'إرسال إنذار الدفع الفوري (WhatsApp)' : 'Relance WhatsApp'}</span>
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>

                </div>

              </div>
            ) : (
              /* Sub-Admin - Course Seating Capacity & Checklist Complétude (Strictly Non-Financial Dashboard) */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Course Seating Levels Occupancy */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-5">
                  <div>
                    <h3 className="text-base font-serif font-bold text-navy border-b border-slate-100 pb-3 uppercase tracking-wide flex items-center justify-between">
                      <span>{isRtl ? 'تتبع نسبة ملء المقاعد بالتخصصات' : 'Taux d’Occupation & Capacité des Classes'}</span>
                      <BookOpen className="w-4.5 h-4.5 text-emerald-800" />
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      {isRtl 
                        ? 'معاينة المقاعد الشاغرة لكل اختصاص في Edimco لطلب إغلاق الدفعات عند الاكتمال:' 
                        : 'Visualisation en direct des places disponibles par formation. Les tranches de places limitées protègent l’intégrité des cours.'}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    {formations.map((course) => {
                      const maxCapacity = courseSeating[course.id] || 20;
                      const occupied = students.filter(s => s.selectedCourseId === course.id && s.status === 'approved').length;
                      const remaining = Math.max(0, maxCapacity - occupied);
                      const percent = Math.min(100, Math.round((occupied / maxCapacity) * 100)) || 0;

                      return (
                        <div key={course.id} className="space-y-1.5 text-xs">
                          <div className="flex justify-between font-semibold">
                            <span className="text-slate-700">{course.title[language]}</span>
                            <span className="text-navy">{occupied} / {maxCapacity} {isRtl ? 'مقعد' : 'places'}</span>
                          </div>
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden relative">
                            <div 
                              className={`h-full rounded-full transition-all duration-300 ${percent >= 90 ? 'bg-rose-600' : percent >= 65 ? 'bg-amber-500' : 'bg-emerald-800'}`}
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-[10px] text-slate-400">
                            <span>{isRtl ? 'النسبة المئوية:' : 'Remplissage :'} {percent}%</span>
                            <span className={remaining === 0 ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}>
                              {remaining === 0 ? (isRtl ? 'مكتمل العدد' : 'COMPLET') : `${remaining} ${isRtl ? 'مقعد شاغر' : 'libre(s)'}`}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Candidate Checklist Complétude Tracker */}
                <div className="lg:col-span-6 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4">
                  <div>
                    <h3 className="text-base font-serif font-bold text-navy flex items-center justify-between border-b border-slate-100 pb-3">
                      <span>{isRtl ? 'مراقبة سريعة لمدى استيفاء وثائق ملفات الطلاب' : 'Complétude Judiciaire des Dossiers Candidats'}</span>
                      <Users className="w-4.5 h-4.5 text-sky-850 text-blue-800" />
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                      {isRtl 
                        ? 'مراقبة سريعة لمدى استيفاء الطلاب وثائقهم المطلوبة قانونيا (شهادة الميلاد، المستوى، نسخة الهوية، شهادة طبية):' 
                        : 'Suivi instantané des pièces fournies par les derniers inscrits. Un dossier complet facilite l’agrément d’État.'}
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 max-h-[360px] overflow-y-auto pr-1">
                    {students.slice(0, 5).map((std) => {
                      const docCount = Object.values(std.docs).filter(Boolean).length;
                      const totalDocs = Object.keys(std.docs).length;
                      return (
                        <div key={std.id} className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl text-xs flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-bold text-navy">{std.fullName}</h4>
                              <p className="text-[10px] text-slate-400 font-mono">ID: {std.id}</p>
                            </div>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold font-mono ${docCount === totalDocs ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                              {docCount} / {totalDocs} {isRtl ? 'وثائق' : 'pièces'}
                            </span>
                          </div>
                          
                          <div className="flex flex-wrap gap-1.5 mt-1">
                            {Object.entries(std.docs).map(([key, val]) => (
                              <span key={key} className={`px-2 py-0.5 rounded-full text-[9px] font-medium ${val ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-slate-200 text-slate-400 border border-slate-200'}`}>
                                {key === 'birthCert' ? (isRtl ? 'ميلاد' : 'Naiss.') :
                                 key === 'schoolCert' ? (isRtl ? 'مدرسية' : 'Scol.') :
                                 key === 'idCopy' ? (isRtl ? 'هوية' : 'CNI') :
                                 key === 'medicalCert' ? (isRtl ? 'شهادة طبية' : 'Med.') : (isRtl ? 'صور' : 'Photos')}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* TAB 2: STUDENT ROSTER */}
        {activeTab === 'roster' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-6 animate-fade-in">
            
            {/* Filter and search bar row */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 font-sans text-xs">
              
              <div className="w-full lg:w-auto relative flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input 
                  type="text"
                  placeholder={isRtl ? 'البحث عن طالب بالاسم كلياً...' : 'Rechercher un étudiant...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full lg:w-72 pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-gold outline-none rounded-xl"
                />
              </div>

              <div className="w-full lg:w-auto flex flex-col sm:flex-row items-center gap-3">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Filter className="w-4 h-4 text-slate-400 shrink-0" />
                  <select
                    value={courseFilter}
                    onChange={(e) => setCourseFilter(e.target.value)}
                    className="w-full sm:w-56 bg-white border border-slate-200 rounded-xl py-2.5 px-3 outline-none shadow-sm"
                  >
                    <option value="all">{isRtl ? 'عرض كل التخصصات' : 'Toutes les spécialités'}</option>
                    {formations.map(f => (
                      <option key={f.id} value={f.id}>{f.title[language]}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={exportRosterToPDF}
                  className="flex items-center gap-2 py-2.5 px-4 bg-navy hover:bg-gold hover:text-navy text-white font-bold rounded-xl transition-all shadow-sm w-full sm:w-auto justify-center cursor-pointer"
                  title={isRtl ? 'تحميل سجل الطلاب كملف PDF' : 'Télécharger le registre étudiant en PDF'}
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{isRtl ? 'تصدير القائمة (PDF)' : 'Exporter le Roster (PDF)'}</span>
                </button>
              </div>

            </div>

            {/* List Table wrapper */}
            <div className="overflow-x-auto border border-slate-100 rounded-xl">
              <table className="w-full text-left border-collapse text-xs font-sans">
                <thead>
                  <tr className="bg-slate-50 text-navy uppercase font-bold tracking-wider text-[10px] border-b border-slate-100">
                    <th className="py-3.5 px-4">{isRtl ? 'الاسم والبيانات' : 'Étudiant / Contact'}</th>
                    <th className="py-3.5 px-4">{isRtl ? 'الدورة / التخصص' : 'Spécialisation'}</th>
                    <th className="py-3.5 px-4">{isRtl ? 'حالة الملف' : 'Accréditation'}</th>
                    <th className="py-3.5 px-3">{isRtl ? 'الوثائق الورقية الواصلة' : 'Dossier Physique checklists'}</th>
                    {userRole === 'admin' && <th className="py-3.5 px-3">{isRtl ? 'تاريخ الدعم المالي' : 'Finances (DA)'}</th>}
                    <th className="py-3.5 px-3 text-center">{isRtl ? 'إجراءات الإدارة' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {filteredStudents.map((std) => {
                    const course = formations.find(f => f.id === std.selectedCourseId);
                      return (
                        <tr key={std.id} className="hover:bg-slate-50/50 transition-colors">
                          
                          {/* Name and contacts info */}
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-bold text-navy text-sm flex items-center gap-1.5">
                                <span>{std.fullName}</span>
                                <span className={`text-[9px] uppercase font-bold px-1.5 rounded-full ${
                                  std.registrationType === 'online' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'
                                }`}>
                                  {std.registrationType}
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-400 mt-1 flex flex-col gap-0.5">
                                <span className="flex items-center gap-1 font-mono">📱 {std.phone}</span>
                                {std.email && <span className="flex items-center gap-1">✉ {std.email}</span>}
                              </div>
                            </div>
                          </td>

                          {/* Specialty */}
                          <td className="py-4 px-4 font-serif">
                            <span className="font-bold text-navy leading-snug block max-w-[150px] truncate">{course?.title[language]}</span>
                            <span className="text-[9px] text-slate-400 capitalize mt-0.5">{course?.category}</span>
                          </td>

                          {/* School Status */}
                          <td className="py-4 px-4 font-sans">
                            <div className="flex flex-col gap-1.5">
                              <span className={`text-[10px] py-1 px-2 rounded-full font-bold uppercase w-fit tracking-wider ${
                                std.status === 'approved' ? 'bg-emerald-100 text-emerald-800' :
                                std.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                              }`}>
                                {std.status === 'approved' ? (isRtl ? 'مؤكد ومقبول' : 'Approuvé') :
                                 std.status === 'pending' ? (isRtl ? 'قيد الانتظار' : 'En Attente') : (isRtl ? 'ملغي' : 'Rejeté')}
                              </span>

                              <div className="flex gap-1">
                                {std.status !== 'approved' && (
                                  <button
                                    onClick={() => handleUpdateStatus(std.id, 'approved')}
                                    className="p-1 hover:bg-emerald-100 text-emerald-700 rounded transition-colors"
                                    title="Approuver l’admission"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                  </button>
                                )}
                                {std.status !== 'pending' && (
                                  <button
                                    onClick={() => handleUpdateStatus(std.id, 'pending')}
                                    className="p-1 hover:bg-amber-100 text-amber-600 rounded transition-colors"
                                    title="Remettre en attente"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </td>

                          {/* Dossier Checklist toggles */}
                          <td className="py-4 px-3 font-sans max-w-[160px]">
                            <div className="flex flex-col gap-1 text-[10px] font-medium text-slate-500">
                              
                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={std.docs.birthCert} 
                                  onChange={() => toggleDocument(std.id, 'birthCert')}
                                  className="rounded text-gold focus:ring-transparent border-slate-300 w-3 h-3"
                                />
                                <span className={std.docs.birthCert ? 'text-navy font-bold line-through' : ''}>
                                  {isRtl ? 'شهادة ميلاد' : 'Acte Naissance'}
                                </span>
                              </label>

                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={std.docs.idCopy} 
                                  onChange={() => toggleDocument(std.id, 'idCopy')}
                                  className="rounded text-gold focus:ring-transparent border-slate-300 w-3 h-3"
                                />
                                <span className={std.docs.idCopy ? 'text-navy font-bold line-through' : ''}>
                                  {isRtl ? 'بطاقة الهوية' : 'Copie CNI'}
                                </span>
                              </label>

                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={std.docs.schoolCert} 
                                  onChange={() => toggleDocument(std.id, 'schoolCert')}
                                  className="rounded text-gold focus:ring-transparent border-slate-300 w-3 h-3"
                                />
                                <span className={std.docs.schoolCert ? 'text-navy font-bold line-through' : ''}>
                                  {isRtl ? 'شهادة مدرسية' : 'Scolarité'}
                                </span>
                              </label>

                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={std.docs.medicalCert} 
                                  onChange={() => toggleDocument(std.id, 'medicalCert')}
                                  className="rounded text-gold focus:ring-transparent border-slate-300 w-3 h-3"
                                />
                                <span className={std.docs.medicalCert ? 'text-navy font-bold line-through' : ''}>
                                  {isRtl ? 'شهادة طبية' : 'Certif Médical'}
                                </span>
                              </label>

                              <label className="flex items-center gap-1.5 cursor-pointer">
                                <input 
                                  type="checkbox" 
                                  checked={std.docs.photos} 
                                  onChange={() => toggleDocument(std.id, 'photos')}
                                  className="rounded text-gold focus:ring-transparent border-slate-300 w-3 h-3"
                                />
                                <span className={std.docs.photos ? 'text-navy font-bold line-through' : ''}>
                                  {isRtl ? 'صور شخصية' : 'Photos'}
                                </span>
                              </label>

                            </div>
                          </td>

                          {/* Finances progress */}
                          {userRole === 'admin' && (
                            <td className="py-4 px-3 font-semibold">
                              <div className="flex flex-col gap-1">
                                <span className="text-slate-800 text-xs">{std.totalPaid.toLocaleString()} DA <span className="text-[10px] text-slate-400 shrink-0">/ {std.totalDue.toLocaleString()}</span></span>
                                
                                <div className="w-24 bg-slate-100 h-1 rounded-full overflow-hidden flex shadow-inner">
                                  <div 
                                    className="bg-emerald-800 h-full rounded-full transition-all" 
                                    style={{ width: `${(std.totalPaid / std.totalDue) * 100}%` }}
                                  />
                                </div>
                                
                                <button
                                  onClick={() => {
                                    setEditingStudent(std);
                                    setNewPayAmount(std.totalDue - std.totalPaid || 5000);
                                  }}
                                  className="text-[10px] text-gold hover:text-gold-hover block font-bold cursor-pointer text-left uppercase tracking-wider"
                                >
                                  {isRtl ? '+ قيد وصل مالي' : '+ Versement'}
                                </button>
                              </div>
                            </td>
                          )}

                          {/* Actions column */}
                          <td className="py-4 px-3 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => handleDeleteStudent(std.id)}
                                className="p-2 hover:bg-rose-50 text-rose-600 rounded-lg transition-colors cursor-pointer"
                                title="Supprimer de la base"
                              >
                                <Trash className="w-4 h-4" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* TAB 3: WALK-IN OFFICE REGISTRATION FORM */}
        {activeTab === 'walkin' && (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden animate-fade-in flex flex-col">
            <div className="bg-navy p-5 text-white">
              <Award className="w-8 h-8 text-gold-hover mb-2" />
              <h3 className="text-lg font-serif font-bold">{isRtl ? 'تسجيل طالب يدوي فوري (مكتب بجاية)' : 'Formulaire d’Inscription Walk-in'}</h3>
              <p className="text-[11px] text-white/75 leading-relaxed">
                {isRtl 
                  ? 'يستخدم هذا النموذج لتسجيل الطلاب والملفات التي تستقبل حضورياً داخل الحرم المدرسي NUMIDIA.' 
                  : 'Renseignez les données administratives et financières pour les admissions physiques reçues au campus de Béjaïa.'}
              </p>
            </div>

            <form onSubmit={handleAddWalkIn} className="p-6 md:p-8 flex flex-col gap-5 text-xs text-slate-700">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full name */}
                <div className="flex flex-col gap-1.5 col-span-2">
                  <label className="font-bold text-navy uppercase tracking-wider">{isRtl ? 'اسم الطالب الكامل باللغة اللاتينية *' : 'Nom et Prénom Complet *'}</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Salim Bouaza"
                    value={newWalkIn.fullName}
                    onChange={(e) => setNewWalkIn(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-3 rounded-xl outline-none"
                  />
                </div>

                {/* Mobile number */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-navy uppercase tracking-wider">{isRtl ? 'رقم الهاتف للتواصل *' : 'Téléphone *'}</label>
                  <input 
                    type="tel"
                    required
                    placeholder="0542 00 00 00"
                    value={newWalkIn.phone}
                    onChange={(e) => setNewWalkIn(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-3 rounded-xl outline-none text-left"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-navy uppercase tracking-wider">{isRtl ? 'البريد الإلكتروني' : 'Adresse Email'}</label>
                  <input 
                    type="email"
                    placeholder="salim@gmail.com"
                    value={newWalkIn.email}
                    onChange={(e) => setNewWalkIn(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-3 rounded-xl outline-none"
                  />
                </div>

                {/* Birthdate */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-navy uppercase tracking-wider">{isRtl ? 'تاريخ الميلاد' : 'Date de naissance'}</label>
                  <input 
                    type="date"
                    value={newWalkIn.birthDate}
                    onChange={(e) => setNewWalkIn(prev => ({ ...prev, birthDate: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-3 rounded-xl outline-none"
                  />
                </div>

                {/* Course Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-bold text-navy uppercase tracking-wider">{isRtl ? 'التكوين / التخصص المرغوب *' : 'Spécialité *'}</label>
                  <select
                    value={newWalkIn.selectedCourseId}
                    onChange={(e) => {
                      const selectedCourse = formations.find(f => f.id === e.target.value);
                      const coursePrice = selectedCourse?.price !== undefined && selectedCourse?.price !== null ? selectedCourse.price : 45000;
                      setNewWalkIn(prev => ({ 
                        ...prev, 
                        selectedCourseId: e.target.value,
                        totalDue: coursePrice
                      }));
                    }}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-3 rounded-xl outline-none font-semibold text-navy font-serif"
                  >
                    {formations.map(f => (
                      <option key={f.id} value={f.id}>{f.title[language]}</option>
                    ))}
                  </select>
                </div>

                {/* Dynamic seat ticker */}
                <div className="sm:col-span-2 p-3 bg-amber-50 rounded-xl border border-amber-200/55 text-[11px] text-amber-800 font-medium">
                  {isRtl ? 'الأماكن المتبقية لهذا التكوين:' : 'Places encore disponibles sur ce cursus : '}{' '}
                  <strong className="text-navy">{getSeatsRemaining(newWalkIn.selectedCourseId)} seats left</strong>
                </div>

                 {/* Financial Ledger Setup */}
                {userRole === 'admin' ? (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-bold text-navy uppercase tracking-wider">{isRtl ? 'المبلغ الإجمالي للتكوين (دج) *' : 'Coût Global (DA) *'}</label>
                      <input 
                        type="number"
                        value={newWalkIn.totalDue}
                        onChange={(e) => setNewWalkIn(prev => ({ ...prev, totalDue: Number(e.target.value) }))}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-3 rounded-xl outline-none"
                      />
                    </div>

                    {/* Initial tranche deposit */}
                    <div className="flex flex-col gap-1.5">
                      <label className="font-bold text-navy uppercase tracking-wider">{isRtl ? 'المبلغ المدفوع فوراً (دج) *' : 'Acompte Versé (DA) *'}</label>
                      <input 
                        type="number"
                        value={newWalkIn.initialPaid}
                        onChange={(e) => setNewWalkIn(prev => ({ ...prev, initialPaid: Number(e.target.value) }))}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2.5 px-3 rounded-xl outline-none"
                      />
                    </div>

                    {/* Payment registration method */}
                    <div className="flex flex-col gap-1.5 col-span-2">
                      <label className="font-bold text-navy uppercase tracking-wider block">{isRtl ? 'طريقة دفع القسط الأول:' : 'Mode de paiement de l’acompte'}</label>
                      <div className="flex gap-4 mt-1">
                        <label className="flex items-center gap-2 cursor-pointer font-semibold text-navy">
                          <input 
                            type="radio" 
                            name="paymthd" 
                            value="cash"
                            checked={newWalkIn.paymentMethod === 'cash'}
                            onChange={() => setNewWalkIn(prev => ({ ...prev, paymentMethod: 'cash' }))}
                            className="text-gold focus:ring-transparent"
                          />
                          <span>{isRtl ? 'نقداً بالخزينة (عن الإدارة)' : 'Espèces Bureau'}</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer font-semibold text-navy">
                          <input 
                            type="radio" 
                            name="paymthd" 
                            value="ccp"
                            checked={newWalkIn.paymentMethod === 'ccp'}
                            onChange={() => setNewWalkIn(prev => ({ ...prev, paymentMethod: 'ccp' }))}
                            className="text-gold focus:ring-transparent"
                          />
                          <span>{isRtl ? 'حوالة بريدية CCP' : 'Versement CCP'}</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer font-semibold text-navy">
                          <input 
                            type="radio" 
                            name="paymthd" 
                            value="transfer"
                            checked={newWalkIn.paymentMethod === 'transfer'}
                            onChange={() => setNewWalkIn(prev => ({ ...prev, paymentMethod: 'transfer' }))}
                            className="text-gold focus:ring-transparent"
                          />
                          <span>{isRtl ? 'تحويل بنكي' : 'Virement Bancaire'}</span>
                        </label>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="col-span-2 p-4 bg-emerald-50/50 border border-emerald-200/50 rounded-xl mt-2 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-800 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-emerald-850 text-navy text-xs uppercase tracking-wide">
                        {isRtl ? 'الإعداد والجدولة المالية قيد الانتظار' : 'Configuration financière en attente'}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                        {isRtl 
                          ? 'بصفتك مساعد إداري (شؤون الطلاب)، سيتم قيد الطالب بشياكة تامة في النظام. سيقوم المكتبي المالي الرئيسي بمراجعة قسط الرسوم وتدشين الدفعة بموجب الوصل المالي لاحقاً.' 
                          : 'Le dossier dinscription administrative de cet étudiant sera validé et les frais (Paiements, CCP/Espèces) seront configurés par l’administrateur principal.'}
                      </p>
                    </div>
                  </div>
                )}

                {/* Submited paper documents checklist */}
                <div className="col-span-2 bg-slate-100/50 p-4 rounded-xl border border-slate-200 space-y-2 mt-2">
                  <p className="font-bold text-navy uppercase tracking-wide border-b border-slate-200/50 pb-1.5">{isRtl ? 'الوثائق المستلمة فوراً باليد:' : 'Dossier de documents remis en main propre'}</p>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-slate-700">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newWalkIn.docs.birthCert} 
                        onChange={() => setNewWalkIn(prev => ({ ...prev, docs: { ...prev.docs, birthCert: !prev.docs.birthCert } }))}
                        className="rounded text-gold focus:ring-transparent"
                      />
                      <span>{isRtl ? 'شهادة ميلاد' : 'Acte de Naissance'}</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newWalkIn.docs.idCopy} 
                        onChange={() => setNewWalkIn(prev => ({ ...prev, docs: { ...prev.docs, idCopy: !prev.docs.idCopy } }))}
                        className="rounded text-gold focus:ring-transparent"
                      />
                      <span>{isRtl ? 'بطاقة الهوية' : 'Copie CNI'}</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newWalkIn.docs.schoolCert} 
                        onChange={() => setNewWalkIn(prev => ({ ...prev, docs: { ...prev.docs, schoolCert: !prev.docs.schoolCert } }))}
                        className="rounded text-gold focus:ring-transparent"
                      />
                      <span>{isRtl ? 'شهادة مدرسية' : 'Certif Scolaire'}</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newWalkIn.docs.medicalCert} 
                        onChange={() => setNewWalkIn(prev => ({ ...prev, docs: { ...prev.docs, medicalCert: !prev.docs.medicalCert } }))}
                        className="rounded text-gold focus:ring-transparent"
                      />
                      <span>{isRtl ? 'شهادة طبيب معالج' : 'Certif Médical'}</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={newWalkIn.docs.photos} 
                        onChange={() => setNewWalkIn(prev => ({ ...prev, docs: { ...prev.docs, photos: !prev.docs.photos } }))}
                        className="rounded text-gold focus:ring-transparent"
                      />
                      <span>{isRtl ? 'صور شخصية (4)' : 'Photos d’identité'}</span>
                    </label>
                  </div>
                </div>

              </div>

              <button
                type="submit"
                className="mt-4 w-full py-3.5 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer text-center"
              >
                {isRtl ? 'إرسال وقيد الطالب رسمياً في النظام' : 'Enregistrer officiellement l’étudiant'}
              </button>

            </form>
          </div>
        )}

        {/* TAB 4: ROSTER AND SEATS MANAGER */}
        {activeTab === 'courses' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-6 animate-fade-in font-sans">
            <div>
              <h3 className="text-base font-serif font-bold text-navy uppercase tracking-wider">{isRtl ? 'بوابة تسيير الأماكن وتعبئة الحجرات' : 'Gestion des Places et Effectifs par Spécialité'}</h3>
              <p className="text-xs text-slate-400 mt-1">
                {isRtl 
                  ? 'قم بتعديل السعة الكلية القصوى لكل تخصص فندقي لتعديل عداد الأماكن المعروض تلقائياً على الموقع.' 
                  : 'Modifiez la capacité d’accueil limite de chaque classe. Les compteurs de places d’études se recalculent automatiquement.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans text-xs">
              {formations.map((f) => {
                const totalMax = courseSeating[f.id] || 20;
                const totalOccupied = students.filter(std => std.selectedCourseId === f.id && std.status === 'approved').length;
                const pct = Math.round((totalOccupied / totalMax) * 100 || 0);

                return (
                  <div key={f.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex flex-col gap-4">
                    <div>
                      <span className="text-[9px] uppercase font-bold py-0.5 px-2 bg-navy text-white rounded w-fit block mb-1">
                        {f.category}
                      </span>
                      <h4 className="font-serif font-bold text-navy text-sm leading-snug line-clamp-1">
                        {f.title[language]}
                      </h4>
                    </div>

                    {/* Progress seats bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between font-bold text-slate-700 text-[11px]">
                        <span>{isRtl ? 'الأماكن المستعملة:' : 'Inscrits validés :'} {totalOccupied} / {totalMax}</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden flex shadow-inner">
                        <div 
                          className={`h-full rounded-full transition-all duration-300 ${
                            pct >= 90 ? 'bg-red-600' : pct >= 65 ? 'bg-amber-600' : 'bg-emerald-800'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {/* Edit Seats Limits */}
                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200/50">
                      <span className="text-slate-500 font-medium">{isRtl ? 'تغيير السعة الاستيعابية:' : 'Capacité maximale :'}</span>
                      <input 
                        type="number"
                        min={totalOccupied}
                        disabled={totalOccupied > totalMax}
                        value={totalMax}
                        onChange={(e) => handleUpdateSeatCapacity(f.id, Number(e.target.value))}
                        className="w-16 p-1.5 bg-white border border-slate-200 rounded text-center font-bold text-navy text-xs outline-none focus:border-gold"
                      />
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* TAB 5: COMPTABILITÉ / FINANCES */}
        {activeTab === 'finances' && (
          userRole !== 'admin' ? (
            <div className="bg-white p-12 rounded-2xl border border-rose-100 shadow-sm flex flex-col items-center justify-center text-center gap-4 animate-fade-in max-w-lg mx-auto my-12 font-sans text-xs">
              <div className="p-4 bg-rose-50 text-rose-600 rounded-full">
                <Lock className="w-12 h-12" />
              </div>
              <h3 className="text-lg font-serif font-bold text-navy uppercase tracking-wider">{isRtl ? 'دخول غير مصرح به!' : 'Accès Strictement Non Autorisé'}</h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
                {isRtl 
                  ? 'عذراً، بصفتك مساعد إداري (شؤون الطلاب)، يمنع قانون الأكاديمية الصالح في Edimco التلاعب أو الاطلاع على الحسابات والأموال.' 
                  : 'Désolé, en tant que gestionnaire adjoint (sub_admin), vous n’avez pas les droits d’accès nécessaires pour consulter ou modifier les transactions financières et la comptabilité globale de l’établissement.'}
              </p>
            </div>
          ) : (
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-6 animate-fade-in font-sans">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                  <h3 className="text-base font-serif font-bold text-navy uppercase tracking-wider">{isRtl ? 'دفتر العمليات والحسابات المالية' : 'Journal de Caisse & Comptabilité Générale'}</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {isRtl 
                      ? 'متابعة تفصيلية لكل عمليات الدفع والتحصيل الواردة من مكاتب وموقع التسجيل.' 
                      : 'Registre consolidé en temps réel de tous les acomptes et règlements perçus pour l’année académique 2025/2026.'}
                  </p>
                </div>
              </div>

              {/* Accounting Summary Mini Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-xs text-slate-700">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <span className="text-slate-400 block font-bold uppercase text-[9px] tracking-wider">{isRtl ? 'الميزانية المتوقعة' : 'Budget Prévisionnel'}</span>
                  <strong className="text-navy text-lg font-serif mt-1 block">{totalExpectedRevenue.toLocaleString()} DA</strong>
                </div>
                <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-xl">
                  <span className="text-emerald-800 block font-bold uppercase text-[9px] tracking-wider">{isRtl ? 'إجمالي المقبوضات' : 'Frais Encaissés'}</span>
                  <strong className="text-emerald-800 text-lg font-serif mt-1 block">{totalCollectedRevenue.toLocaleString()} DA</strong>
                </div>
                <div className="p-4 bg-rose-50/50 border border-rose-100 rounded-xl">
                  <span className="text-rose-800 block font-bold uppercase text-[9px] tracking-wider">{isRtl ? 'المستحقات المعلقة' : 'Total Impayés'}</span>
                  <strong className="text-rose-800 text-lg font-serif mt-1 block">{pendingTranchesTotal.toLocaleString()} DA</strong>
                </div>
              </div>

              {/* Detailed payments log grid */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-sans">
                  <thead>
                    <tr className="bg-slate-50 text-navy uppercase font-bold tracking-wider text-[10px] border-b border-slate-100">
                      <th className="py-3 px-4">{isRtl ? 'التاريخ' : 'Date d’encaissement'}</th>
                      <th className="py-3 px-4">{isRtl ? 'الاسم الكامل للطالب' : 'Identité de l’Étudiant'}</th>
                      <th className="py-3 px-4">{isRtl ? 'بيان الدفعة المحصلة' : 'Description / Libellé'}</th>
                      <th className="py-3 px-4">{isRtl ? 'طريقة التحصيل' : 'Mode de Règlement'}</th>
                      <th className="py-3 px-4 text-right">{isRtl ? 'القيمة المالية' : 'Montant perçu'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {students.flatMap(std => 
                      (std.payments || []).map(p => ({
                        ...p,
                        studentName: std.fullName
                      }))
                    ).length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-slate-400 font-sans text-xs">
                          {isRtl ? 'لم تسجل أي دفعات مالية في الخزينة بعد.' : 'Aucun versement enregistré pour le moment.'}
                        </td>
                      </tr>
                    ) : (
                      students.flatMap(std => 
                        (std.payments || []).map(p => ({
                          ...p,
                          studentName: std.fullName
                        }))
                      )
                      .sort((a, b) => b.date.localeCompare(a.date))
                      .map((p, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-slate-500">{p.date}</td>
                          <td className="py-3.5 px-4 font-bold text-navy">{p.studentName}</td>
                          <td className="py-3.5 px-4 text-slate-600">{p.label}</td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold ${
                              p.method === 'cash' ? 'bg-amber-100 text-amber-800' :
                              p.method === 'ccp' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                            }`}>
                              {p.method}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right font-bold text-emerald-800 font-serif">
                            +{p.amount.toLocaleString()} DA
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          )
        )}

        {activeTab === 'cms' && (
          <AdminCMSView 
            language={language} 
            formations={formations}
            setFormations={setFormations}
          />
        )}

      </div>

      {/* VERSEMENT PAYMENT RECORDING DIALOG MODAL */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-100 shadow-2xl overflow-hidden relative font-sans text-xs animate-fade-in text-slate-800">
            
            <button 
              onClick={() => setEditingStudent(null)}
              className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="bg-navy p-5 text-white">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gold">
                {isRtl ? 'قيد وصل مالي وتصدير وصل للغلاف' : 'Enregistrer un Versement'}
              </h3>
              <p className="font-serif text-base font-bold mt-1">{editingStudent.fullName}</p>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-slate-400">{isRtl ? 'المبلغ المستحق الدفع حالياً:' : 'Solde restant à payer :'}</span>
                <strong className="text-rose-700 text-sm">{(editingStudent.totalDue - editingStudent.totalPaid).toLocaleString()} DA</strong>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-navy">{isRtl ? 'مبلغ القسط المحصل حالياً (دج)' : 'Montant encaisse (DA)'}</label>
                <input 
                  type="number"
                  value={newPayAmount}
                  onChange={(e) => setNewPayAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2 px-3 rounded-xl outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-navy">{isRtl ? 'طريقة التحصيل' : 'Mode de versement'}</label>
                <select
                  value={newPayMethod}
                  onChange={(e) => setNewPayMethod(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2 px-3 rounded-xl outline-none"
                >
                  <option value="cash">{isRtl ? 'دفع نقدي بالمدرسة' : 'Espèces Bureau'}</option>
                  <option value="ccp">{isRtl ? 'حوالة CCP بريدية' : 'CCP Post'}</option>
                  <option value="transfer">{isRtl ? 'تحويل حساب بنكي' : 'Virement'}</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-bold text-navy">{isRtl ? 'بيان الدفعة' : 'Libellé description'}</label>
                <input 
                  type="text"
                  value={newPayLabel}
                  onChange={(e) => setNewPayLabel(e.target.value)}
                  placeholder="e.g. Versement Tranche 2"
                  className="w-full bg-slate-50 border border-slate-200 focus:border-gold py-2 px-3 rounded-xl outline-none"
                />
              </div>

              <button
                onClick={() => {
                  handleAddPayment(editingStudent.id);
                  setEditingStudent(null);
                }}
                className="mt-2 w-full py-3 bg-navy hover:bg-gold hover:text-navy text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer text-center"
              >
                {isRtl ? 'تسجيل القسط فوراً' : 'Valider le paiement'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
