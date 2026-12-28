"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  Archive,
  BookOpen,
  Check,
  Mail,
  MoreVertical,
  Plus,
  Search,
  Send,
  UserCheck,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AdminTopbarActions } from "@/features/admin/admin-topbar-actions";
import { useNotifications } from "@/features/admin/notifications-context";
import { cn } from "@/lib/utils";
import { INITIAL_TEACHERS, type TeacherRecord } from "./data";

type TeacherFilter = "all" | "active" | "invited";

const FILTER_TABS: { id: TeacherFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "invited", label: "Invited" },
];

export function TeachersView() {
  const { addNotification } = useNotifications();
  const [teachers, setTeachers] = useState<TeacherRecord[]>(INITIAL_TEACHERS);
  const [filter, setFilter] = useState<TeacherFilter>("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [openRowMenuId, setOpenRowMenuId] = useState<string | null>(null);

  // Add teacher modal state
  const [addOpen, setAddOpen] = useState(false);
  const [teacherName, setTeacherName] = useState("");
  const [teacherEmail, setTeacherEmail] = useState("");
  const [teacherClass, setTeacherClass] = useState("");

  // Assign class modal state
  const [assignTarget, setAssignTarget] = useState<TeacherRecord | null>(null);
  const [assignClassInput, setAssignClassInput] = useState("");

  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openRowMenuId) return;

    function handleClickOutside(event: MouseEvent) {
      if (
        tableRef.current &&
        !tableRef.current.contains(event.target as Node)
      ) {
        setOpenRowMenuId(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenRowMenuId(null);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openRowMenuId]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredTeachers = teachers.filter((teacher) => {
    if (filter === "active" && teacher.status !== "active") return false;
    if (filter === "invited" && teacher.status !== "invited") return false;
    if (!normalizedQuery) return true;

    return (
      teacher.name.toLowerCase().includes(normalizedQuery) ||
      teacher.email.toLowerCase().includes(normalizedQuery) ||
      teacher.classes.toLowerCase().includes(normalizedQuery) ||
      teacher.lastSignIn.toLowerCase().includes(normalizedQuery) ||
      teacher.status.includes(normalizedQuery)
    );
  });

  const visibleTeachers =
    showAll || normalizedQuery.length > 0
      ? filteredTeachers
      : filteredTeachers.slice(0, 3);

  const hasMore = !normalizedQuery && filteredTeachers.length > 3;

  function handleAddTeacher(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = teacherName.trim();
    const email = teacherEmail.trim().toLowerCase();
    if (!name || !email) return;

    const created: TeacherRecord = {
      id: crypto.randomUUID(),
      name,
      email,
      classes: teacherClass.trim() || "No classes yet",
      lastSignIn: "Not yet",
      status: "invited",
    };

    setTeachers((prev) => [created, ...prev]);
    setTeacherName("");
    setTeacherEmail("");
    setTeacherClass("");
    setAddOpen(false);

    addNotification({
      title: `Invited ${created.name}`,
      description: `Sign-in invite sent to ${created.email}.`,
      category: "info",
      actionLabel: "View teachers",
      actionHref: "/teachers",
    });
  }

  function handleResendInvite(teacher: TeacherRecord) {
    setOpenRowMenuId(null);
    addNotification({
      title: `Invitation resent to ${teacher.name}`,
      description: `Fresh sign-in link sent to ${teacher.email}.`,
      category: "info",
    });
  }

  function handleActivateTeacher(teacher: TeacherRecord) {
    setTeachers((prev) =>
      prev.map((item) =>
        item.id === teacher.id
          ? { ...item, status: "active", lastSignIn: "Just now" }
          : item
      )
    );
    setOpenRowMenuId(null);
    addNotification({
      title: `${teacher.name} is now active`,
      description: "Instructor access activated for I-SAY classrooms.",
      category: "success",
    });
  }

  function openAssignModal(teacher: TeacherRecord) {
    setOpenRowMenuId(null);
    setAssignTarget(teacher);
    setAssignClassInput(
      teacher.classes === "No classes yet" ? "" : teacher.classes
    );
  }

  function handleSaveClass(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!assignTarget) return;
    const nextClass = assignClassInput.trim() || "No classes yet";

    setTeachers((prev) =>
      prev.map((item) =>
        item.id === assignTarget.id ? { ...item, classes: nextClass } : item
      )
    );

    addNotification({
      title: `Updated class for ${assignTarget.name}`,
      description: `Assigned to ${nextClass}.`,
      category: "success",
    });
    setAssignTarget(null);
  }

  function handleArchiveTeacher(teacher: TeacherRecord) {
    setTeachers((prev) => prev.filter((item) => item.id !== teacher.id));
    setOpenRowMenuId(null);
    addNotification({
      title: `Archived ${teacher.name}`,
      description: `${teacher.email} moved out of active teachers.`,
      category: "info",
    });
  }

  return (
    <div>
      {/* Header Row */}
      <div className="isay-enter-1 relative z-30 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-[26px] font-bold tracking-[-0.025em] text-[#1c224c]">
          Teachers
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          <search className="relative min-w-[200px] flex-1 sm:w-[260px] sm:flex-initial">
            <label htmlFor="teachers-search" className="sr-only">
              Search teachers
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-[15px] -translate-y-1/2 text-[#7f87a8]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <input
              id="teachers-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search teachers"
              className="h-10 w-full rounded-xl border border-transparent bg-[#f1f3fb] pr-9 pl-10 text-[13.5px] text-[#1c224c] placeholder:text-[#7f87a8] outline-none transition-all focus:border-[#d6dcf8] focus:bg-white focus:ring-2 focus:ring-[#4c59e8]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear teacher search"
                className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-[#7f87a8] transition-colors hover:bg-[#e5e9fa] hover:text-[#1c224c]"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            )}
          </search>

          <button
            type="button"
            onClick={() => setAddOpen(true)}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-b from-[#5c63ee] to-[#464dd6] px-4 text-[13px] font-semibold text-white shadow-[0_4px_12px_-4px_rgba(70,77,214,0.45)] transition-all hover:-translate-y-px hover:brightness-105 active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
          >
            <Plus className="size-4" strokeWidth={2.3} aria-hidden="true" />
            <span>Add teacher</span>
          </button>

          <span
            aria-hidden="true"
            className="hidden h-6 w-px bg-[#eaedf8] sm:block"
          />

          <AdminTopbarActions />
        </div>
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter teachers by status"
        className="isay-enter-2 relative z-10 mt-6 flex items-center gap-6 border-b border-[#eef1f9]"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab.id)}
              className={cn(
                "relative -mb-px cursor-pointer border-b-2 pb-3 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4c59e8]",
                isActive
                  ? "border-[#4c59e8] font-semibold text-[#4c59e8]"
                  : "border-transparent text-[#6f7798] hover:text-[#1c224c]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Teachers Table */}
      <div
        ref={tableRef}
        className="isay-enter-3 relative z-10 mt-4 overflow-x-auto pb-28 -mb-28 lg:overflow-visible lg:pb-0 lg:mb-0"
      >
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#eef1f9] text-[12px] font-medium text-[#7b83a3]">
              <th scope="col" className="py-3 pr-4 font-medium">
                Teacher
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Classes
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Last sign-in
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                Status
              </th>
              <th scope="col" className="w-12 py-3 pl-4 text-right font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef1f9]">
            {visibleTeachers.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-12 text-center text-[13.5px] text-[#7c84a4]"
                >
                  No teachers found.
                </td>
              </tr>
            ) : (
              visibleTeachers.map((teacher) => (
                <tr
                  key={teacher.id}
                  className="transition-colors hover:bg-[#fafbff]"
                >
                  <td className="py-4 pr-4">
                    <p className="text-[14px] font-medium text-[#1c224c]">
                      {teacher.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-[#767e9e]">
                      {teacher.email}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-[13.5px] font-medium text-[#1c224c]">
                    {teacher.classes}
                  </td>

                  <td className="px-4 py-4 text-[13.5px] text-[#2d3566]">
                    {teacher.lastSignIn}
                  </td>

                  <td className="px-4 py-4">
                    {teacher.status === "active" ? (
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#2c8a56]">
                        <Check
                          className="size-3.5"
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span>Active</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#667099]">
                        <Mail
                          className="size-3.5"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>Invited</span>
                      </span>
                    )}
                  </td>

                  <td className="relative py-4 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenRowMenuId((prev) =>
                          prev === teacher.id ? null : teacher.id
                        )
                      }
                      aria-expanded={openRowMenuId === teacher.id}
                      aria-haspopup="menu"
                      aria-label={`Actions for ${teacher.name}`}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#6f7798] transition-colors hover:bg-[#f0f2fc] hover:text-[#1c224c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
                    >
                      <MoreVertical className="size-4" aria-hidden="true" />
                    </button>

                    {openRowMenuId === teacher.id && (
                      <div
                        role="menu"
                        className="isay-dropdown-enter absolute top-[calc(100%-8px)] right-0 z-40 w-48 rounded-xl border border-[#e3e8f6] bg-white p-1.5 text-left shadow-[0_14px_34px_-12px_rgba(20,25,66,0.2)]"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => openAssignModal(teacher)}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
                        >
                          <BookOpen
                            className="size-3.5 text-[#4c59e8]"
                            aria-hidden="true"
                          />
                          <span>Assign class</span>
                        </button>

                        {teacher.status === "invited" && (
                          <>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => handleResendInvite(teacher)}
                              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
                            >
                              <Send
                                className="size-3.5 text-[#4c59e8]"
                                aria-hidden="true"
                              />
                              <span>Resend invite</span>
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => handleActivateTeacher(teacher)}
                              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#2d3566] transition-colors hover:bg-[#f4f6fd] hover:text-[#1c224c]"
                            >
                              <UserCheck
                                className="size-3.5 text-[#2c8a56]"
                                aria-hidden="true"
                              />
                              <span>Mark as active</span>
                            </button>
                          </>
                        )}

                        <div className="my-1 border-t border-[#eef1f9]" />

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => handleArchiveTeacher(teacher)}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-[12.5px] font-medium text-[#c95a49] transition-colors hover:bg-[#fdf2f0]"
                        >
                          <Archive className="size-3.5" aria-hidden="true" />
                          <span>Archive teacher</span>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Centered See more link */}
      {hasMore && (
        <div className="isay-enter-4 mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="cursor-pointer rounded-lg px-3 py-1.5 text-[13px] font-semibold text-[#4c59e8] transition-colors hover:bg-[#f2f4ff] hover:text-[#3b47d6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4c59e8]"
          >
            {showAll
              ? "Show less"
              : `See more (${filteredTeachers.length - 3})`}
          </button>
        </div>
      )}

      {/* Add Teacher Modal */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              Add teacher
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Send an I-SAY instructor invitation and optionally assign a Basic
              English class.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddTeacher} className="mt-2 space-y-4">
            <div>
              <label
                htmlFor="teacher-name"
                className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
              >
                Full name
              </label>
              <input
                id="teacher-name"
                type="text"
                required
                value={teacherName}
                onChange={(e) => setTeacherName(e.target.value)}
                placeholder="e.g. Ms. Mendoza"
                className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 text-[13.5px] text-[#1c224c] placeholder:text-[#8d95b5] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
              />
            </div>

            <div>
              <label
                htmlFor="teacher-email"
                className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
              >
                School email
              </label>
              <input
                id="teacher-email"
                type="email"
                required
                spellCheck={false}
                value={teacherEmail}
                onChange={(e) => setTeacherEmail(e.target.value)}
                placeholder="mendoza@school.edu.ph"
                className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 text-[13.5px] text-[#1c224c] placeholder:text-[#8d95b5] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
              />
            </div>

            <div>
              <label
                htmlFor="teacher-class"
                className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
              >
                Assigned class{" "}
                <span className="font-normal text-[#9aa2c2]">(optional)</span>
              </label>
              <input
                id="teacher-class"
                type="text"
                value={teacherClass}
                onChange={(e) => setTeacherClass(e.target.value)}
                placeholder="e.g. Grade 5 Sampaguita"
                className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 text-[13.5px] text-[#1c224c] placeholder:text-[#8d95b5] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="h-9 cursor-pointer rounded-lg border border-[#dfe4f6] bg-white px-4 text-[13px] font-medium text-[#47507d] transition-colors hover:bg-[#f6f7fd]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-lg bg-gradient-to-b from-[#5c63ee] to-[#464dd6] px-4 text-[13px] font-semibold text-white shadow-[0_3px_10px_-3px_rgba(70,77,214,0.45)] transition-all hover:brightness-105"
              >
                Send invite
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Assign Class Modal */}
      <Dialog
        open={Boolean(assignTarget)}
        onOpenChange={(open) => !open && setAssignTarget(null)}
      >
        <DialogContent className="rounded-2xl border border-[#e3e8f6] bg-white p-6 sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-[18px] font-semibold text-[#1c224c]">
              Assign class
            </DialogTitle>
            <DialogDescription className="text-[13px] text-[#737b9c]">
              Set the Basic English classroom for {assignTarget?.name}.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveClass} className="mt-2 space-y-4">
            <div>
              <label
                htmlFor="assign-class-input"
                className="mb-1.5 block text-[12.5px] font-medium text-[#6b7280]"
              >
                Class name
              </label>
              <input
                id="assign-class-input"
                type="text"
                value={assignClassInput}
                onChange={(e) => setAssignClassInput(e.target.value)}
                placeholder="e.g. Grade 7 Sunflower"
                className="h-10 w-full rounded-lg border border-[#d6dcf0] bg-white px-3.5 text-[13.5px] text-[#1c224c] placeholder:text-[#8d95b5] outline-none transition-colors focus:border-[#4c59e8] focus:ring-2 focus:ring-[#4c59e8]/15"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setAssignTarget(null)}
                className="h-9 cursor-pointer rounded-lg border border-[#dfe4f6] bg-white px-4 text-[13px] font-medium text-[#47507d] hover:bg-[#f6f7fd]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 cursor-pointer rounded-lg bg-gradient-to-b from-[#5c63ee] to-[#464dd6] px-4 text-[13px] font-semibold text-white hover:brightness-105"
              >
                Save
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
