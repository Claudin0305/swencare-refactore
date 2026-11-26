'use client';

import React, { useState, useMemo } from 'react';
import { Search, ChevronDown, MoreVertical, UserCheck, KeyRound, ShieldAlert, Mail } from 'lucide-react';
import clsx from 'clsx';
import { DataTable, ColumnDef, DataTableBadge } from '@/components/ui/DataTable';

export interface SystemUserItem {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  avatarBg?: string;
  department: string;
  role: string;
  status: 'Active' | 'Onboarding' | 'On Leave';
  joinedDate: string;
  matricule?: string;
}

export const initialSystemUsers: SystemUserItem[] = [
  {
    id: 'u-1',
    name: 'Alex Morgan',
    email: 'alex.m@company.com',
    avatarBg: 'bg-blue-100 text-blue-700',
    department: 'Engineering',
    role: 'Senior Developer',
    status: 'Active',
    joinedDate: '12 Jan, 2021',
    matricule: 'DEV-8491'
  },
  {
    id: 'u-2',
    name: 'Sarah Connor',
    email: 'sarah.c@company.com',
    avatarBg: 'bg-emerald-100 text-emerald-700',
    department: 'HR',
    role: 'HR Specialist',
    status: 'Active',
    joinedDate: '03 Mar, 2022',
    matricule: 'RH-2091'
  },
  {
    id: 'u-3',
    name: 'David Kim',
    email: 'david.k@company.com',
    avatarBg: 'bg-amber-100 text-amber-700',
    department: 'Engineering',
    role: 'Junior Developer',
    status: 'Onboarding',
    joinedDate: '15 Aug, 2024',
    matricule: 'DEV-9912'
  },
  {
    id: 'u-4',
    name: 'Emily Watson',
    email: 'emily.w@company.com',
    avatarBg: 'bg-rose-100 text-rose-700',
    department: 'Sales',
    role: 'Account Executive',
    status: 'On Leave',
    joinedDate: '20 Jun, 2020',
    matricule: 'SAL-1029'
  },
  {
    id: 'u-5',
    name: 'Michael Brown',
    email: 'michael.b@company.com',
    avatarBg: 'bg-purple-100 text-purple-700',
    department: 'Marketing',
    role: 'Senior Developer',
    status: 'Active',
    joinedDate: '10 Nov, 2023',
    matricule: 'MKT-4410'
  },
  {
    id: 'u-6',
    name: 'Dr. Valérie Beaubrun',
    email: 'valerie.b@swencare.ht',
    avatarBg: 'bg-sky-100 text-sky-700',
    department: 'Chirurgie',
    role: 'Praticien Hospitalier Senior',
    status: 'Active',
    joinedDate: '01 Jan, 2019',
    matricule: 'MED-1044'
  },
  {
    id: 'u-7',
    name: 'Dr. Marc-Antoine Joseph',
    email: 'marc.j@swencare.ht',
    avatarBg: 'bg-indigo-100 text-indigo-700',
    department: 'Urgences',
    role: 'Médecin Urgentiste',
    status: 'Active',
    joinedDate: '14 Fév, 2020',
    matricule: 'URG-2918'
  },
  {
    id: 'u-8',
    name: 'Inf. Nadège Duperval',
    email: 'nadege.d@swencare.ht',
    avatarBg: 'bg-teal-100 text-teal-700',
    department: 'Soins Intensifs',
    role: 'Infirmière Major',
    status: 'Active',
    joinedDate: '05 Sep, 2021',
    matricule: 'INF-3810'
  }
];

export function EmployeeDirectoryTable({
  title,
  onAction
}: {
  title?: string;
  onAction?: (user: SystemUserItem, action: string) => void;
}) {
  const [users, setUsers] = useState<SystemUserItem[]>(initialSystemUsers);
  const [search, setSearch] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Départements uniques
  const departments = useMemo(() => {
    const set = new Set<string>();
    users.forEach((u) => set.add(u.department));
    return Array.from(set);
  }, [users]);

  // Utilisateurs filtrés
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        u.role.toLowerCase().includes(search.toLowerCase());
      const matchDept = departmentFilter === 'all' || u.department === departmentFilter;
      const matchStatus = statusFilter === 'all' || u.status === statusFilter;
      return matchSearch && matchDept && matchStatus;
    });
  }, [users, search, departmentFilter, statusFilter]);

  const columns: ColumnDef<SystemUserItem>[] = [
    {
      key: 'user',
      header: 'Users',
      render: (u) => (
        <div className="flex items-center gap-3">
          <div
            className={clsx(
              'w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs shrink-0 border border-gray-200/90 shadow-2xs',
              u.avatarBg || 'bg-gray-100 text-gray-700'
            )}
          >
            {u.name
              .split(' ')
              .map((n) => n[0])
              .slice(0, 2)
              .join('')}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 leading-snug tracking-tight truncate">
              {u.name}
            </p>
            <p className="text-xs text-gray-500 font-normal truncate mt-0.5">
              {u.email}
            </p>
          </div>
        </div>
      )
    },
    {
      key: 'department',
      header: 'Department',
      render: (u) => (
        <span className="text-sm text-gray-700 font-normal">
          {u.department}
        </span>
      )
    },
    {
      key: 'role',
      header: 'Role',
      render: (u) => (
        <span className="text-sm text-gray-700 font-normal">
          {u.role}
        </span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (u) => (
        <DataTableBadge
          variant={
            u.status === 'Active'
              ? 'success'
              : u.status === 'Onboarding'
              ? 'purple'
              : 'danger'
          }
        >
          {u.status}
        </DataTableBadge>
      )
    },
    {
      key: 'joined',
      header: 'Joined',
      render: (u) => (
        <span className="text-sm text-gray-700 font-normal">
          {u.joinedDate}
        </span>
      )
    }
  ];

  return (
    <DataTable<SystemUserItem>
      title={title}
      actionsColumnHeader="Action"
      toolbarActions={
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* 1. Champ de Recherche Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-primary focus:bg-white bg-gray-50 text-gray-900 placeholder:text-gray-400 transition-all w-36 sm:w-44"
            />
          </div>

          {/* 2. Dropdown All Department */}
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="appearance-none pl-3 pr-7 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-medium text-gray-700 shadow-2xs hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-clinical-primary cursor-pointer"
            >
              <option value="all">All Department</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* 3. Dropdown Status */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-3 pr-7 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-medium text-gray-700 shadow-2xs hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-clinical-primary cursor-pointer"
            >
              <option value="all">Status</option>
              <option value="Active">Active</option>
              <option value="Onboarding">Onboarding</option>
              <option value="On Leave">On Leave</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      }
      columns={columns}
      data={filteredUsers}
      keyField="id"
      pageSize={6}
      showColumnVisibility={false}
      renderRowActions={(u, closeMenu) => (
        <>
          <button
            type="button"
            onClick={() => {
              onAction?.(u, 'edit');
              closeMenu();
            }}
            className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5 text-clinical-primary" />
            <span>Modifier le profil</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onAction?.(u, 'resetPassword');
              closeMenu();
            }}
            className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 text-gray-500" />
            <span>Réinitialiser accès & mot de passe</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onAction?.(u, 'email');
              closeMenu();
            }}
            className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-gray-800 font-medium hover:bg-gray-50 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5 text-gray-500" />
            <span>Envoyer notification</span>
          </button>
          <div className="border-t border-gray-100 my-1" />
          <button
            type="button"
            onClick={() => {
              setUsers(users.map((item) => (item.id === u.id ? { ...item, status: 'On Leave' } : item)));
              closeMenu();
            }}
            className="w-full px-4 py-2 text-xs flex items-center gap-2.5 text-rose-600 font-medium hover:bg-rose-50 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
            <span>Suspendre la session</span>
          </button>
        </>
      )}
      emptyMessage="Aucun utilisateur trouvé."
    />
  );
}
