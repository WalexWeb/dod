import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Download,
  LogOut,
  Plus,
  Save,
  Terminal,
  Trash2,
} from "lucide-react";
import {
  DEFAULT_SITE_CONTENT,
  clearRegistrations,
  getRegistrationNames,
  getSiteContent,
  loginAdmin,
  resolveAssetUrl,
  saveSiteContent,
  uploadPhoto,
  type SiteContent,
} from "../data/adminContent";

const fieldClassName =
  "mt-2 w-full border border-[#2A2E2A] bg-[#0A0C0A] px-4 py-3 font-mono text-sm text-[#D8DED8] outline-none transition placeholder:text-[#4A4F4A] focus:border-[#F5A623]";
const labelClassName =
  "block font-mono text-xs tracking-[0.16em] text-[#9AA39A]";
const panelClassName = "border border-[#2A2E2A] bg-[#0C0E0C]";

function Admin() {
  const [authorized, setAuthorized] = useState(false);
  const [password, setPassword] = useState("");
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [registrations, setRegistrations] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const [isClearingRegistrations, setIsClearingRegistrations] = useState(false);

  useEffect(() => {
    if (!authorized) return;
    void Promise.all([getSiteContent(), getRegistrationNames()])
      .then(([loadedContent, loadedRegistrations]) => {
        setContent(loadedContent);
        setRegistrations(loadedRegistrations);
        setError("");
      })
      .catch((loadError) => {
        setError(
          loadError instanceof Error
            ? loadError.message
            : "Не удалось загрузить данные.",
        );
      });
  }, [authorized]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password.trim()) {
      setError("Введите пароль для входа.");
      return;
    }
    try {
      const authorizedByServer = await loginAdmin(password);
      if (!authorizedByServer) {
        setError("Неверный пароль.");
        return;
      }
      const [loadedContent, loadedRegistrations] = await Promise.all([
        getSiteContent(),
        getRegistrationNames(),
      ]);
      setContent(loadedContent);
      setRegistrations(loadedRegistrations);
      setError("");
      setAuthorized(true);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Не удалось загрузить данные.",
      );
    }
  };

  const updateProgramItem = (
    index: number,
    field: "time" | "title" | "place" | "description",
    value: string,
  ) => {
    setContent((current) => ({
      ...current,
      program: current.program.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
    setMessage("");
  };

  const updateSpecialization = (
    index: number,
    field: "short" | "title" | "desc" | "code" | "specialty",
    value: string,
  ) => {
    setContent((current) => ({
      ...current,
      specializations: current.specializations.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
    setMessage("");
  };

  const addProgramItem = () => {
    setContent((current) => ({
      ...current,
      program: [
        ...current.program,
        { time: "", title: "", place: "", description: "" },
      ],
    }));
    setMessage("");
  };

  const removeProgramItem = (index: number) => {
    setContent((current) => ({
      ...current,
      program: current.program.filter((_, itemIndex) => itemIndex !== index),
    }));
    setMessage("");
  };

  const addSpecialization = () => {
    setContent((current) => ({
      ...current,
      specializations: [
        ...current.specializations,
        {
          id: crypto.randomUUID(),
          short: "",
          title: "",
          desc: "",
          code: "",
          specialty: "",
        },
      ],
    }));
    setMessage("");
  };

  const removeSpecialization = (index: number) => {
    setContent((current) => ({
      ...current,
      specializations: current.specializations.filter(
        (_, itemIndex) => itemIndex !== index,
      ),
    }));
    setMessage("");
  };

  const updatePhoto = (index: number, field: "src" | "cap", value: string) => {
    setContent((current) => ({
      ...current,
      photos: current.photos.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    }));
    setMessage("");
  };

  const addPhoto = () => {
    setContent((current) => ({
      ...current,
      photos: [...current.photos, { src: "", cap: "" }],
    }));
    setMessage("");
  };

  const removePhoto = (index: number) => {
    setContent((current) => ({
      ...current,
      photos: current.photos.filter((_, itemIndex) => itemIndex !== index),
    }));
    setMessage("");
  };

  const handlePhotoUpload = async (index: number, file: File | undefined) => {
    if (!file) return;
    try {
      const src = await uploadPhoto(file);
      updatePhoto(index, "src", src);
      setError("");
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Не удалось загрузить фотографию.",
      );
    }
  };

  const handleSave = async () => {
    try {
      const savedContent = await saveSiteContent(content);
      setContent(savedContent);
      setMessage("Изменения сохранены на сервере.");
      setError("");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Не удалось сохранить изменения.",
      );
    }
  };

  const handleClearRegistrations = async () => {
    if (
      registrations.length === 0 ||
      !window.confirm(
        `Удалить все ${registrations.length} заявок? Это действие нельзя отменить.`,
      )
    ) {
      return;
    }

    setIsClearingRegistrations(true);
    setError("");
    setMessage("");
    try {
      const deletedCount = await clearRegistrations();
      setRegistrations([]);
      setMessage(`Список очищен. Удалено заявок: ${deletedCount}.`);
    } catch (clearError) {
      setError(
        clearError instanceof Error
          ? clearError.message
          : "Не удалось очистить список заявок.",
      );
    } finally {
      setIsClearingRegistrations(false);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    setError("");
    try {
      const {
        AlignmentType,
        Document,
        Packer,
        Paragraph,
        Table,
        TableCell,
        TableRow,
        TextRun,
        WidthType,
      } = await import("docx");
      const document = new Document({
        sections: [
          {
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: "СПИСОК ЗАРЕГИСТРИРОВАННЫХ УЧАСТНИКОВ",
                    bold: true,
                    size: 28,
                  }),
                ],
                spacing: { after: 240 },
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: `Выгружено: ${new Date().toLocaleDateString("ru-RU")}`,
                    size: 20,
                  }),
                ],
                spacing: { after: 360 },
              }),
              new Table({
                width: { size: 100, type: WidthType.PERCENTAGE },
                rows: [
                  new TableRow({
                    children: [
                      new TableCell({
                        width: { size: 70, type: WidthType.PERCENTAGE },
                        children: [
                          new Paragraph({
                            children: [
                              new TextRun({ text: "ФИО", bold: true }),
                            ],
                          }),
                        ],
                      }),
                      new TableCell({
                        width: { size: 30, type: WidthType.PERCENTAGE },
                        children: [
                          new Paragraph({
                            children: [
                              new TextRun({
                                text: "Отметка о явке",
                                bold: true,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  ...registrations.map(
                    (name) =>
                      new TableRow({
                        children: [
                          new TableCell({
                            children: [
                              new Paragraph({
                                children: [new TextRun({ text: name })],
                              }),
                            ],
                          }),
                          new TableCell({
                            children: [new Paragraph({ text: "" })],
                          }),
                        ],
                      }),
                  ),
                ],
              }),
            ],
          },
        ],
      });

      const blob = await Packer.toBlob(document);
      const downloadUrl = URL.createObjectURL(blob);
      const link = window.document.createElement("a");
      link.href = downloadUrl;
      link.download = "spisok-uchastnikov.docx";
      link.click();
      URL.revokeObjectURL(downloadUrl);
    } catch (exportError) {
      setError(
        exportError instanceof Error
          ? exportError.message
          : "Не удалось сформировать DOCX.",
      );
    } finally {
      setIsExporting(false);
    }
  };

  if (!authorized) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0A0C0A] px-5 py-12 font-sans text-[#D8DED8] selection:bg-[#F5A623] selection:text-[#0A0C0A]">
        <div className="w-full max-w-md">
          <a
            href="/"
            className="mb-8 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#7A827A] transition hover:text-[#F5A623]"
          >
            <ArrowLeft size={14} />
            НА ГЛАВНУЮ
          </a>

          <form onSubmit={handleLogin} className={panelClassName}>
            <div className="flex items-center justify-between border-b border-[#2A2E2A] px-5 py-4">
              <span className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#D8DED8]">
                <Terminal size={16} className="text-[#F5A623]" />
                ADMIN.ACCESS
              </span>
              <span className="h-2 w-2 animate-pulse bg-[#F5A623]" />
            </div>

            <div className="p-6 sm:p-8">
              <p className="mb-2 font-mono text-xs tracking-[0.2em] text-[#F5A623]">
                // ЗАКРЫТЫЙ РАЗДЕЛ
              </p>
              <h1 className="text-3xl font-black uppercase tracking-tight text-[#E8EDE8]">
                ВХОД
                <br />
                АДМИНИСТРАТОРА
              </h1>

              <label className={`${labelClassName} mt-8`}>
                ПАРОЛЬ
                <input
                  autoFocus
                  required
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Введите пароль"
                  className={fieldClassName}
                />
              </label>

              {error && (
                <p role="alert" className="mt-4 font-mono text-xs text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-6 w-full border border-[#F5A623] bg-[#F5A623] px-5 py-3.5 font-mono text-xs font-bold tracking-[0.15em] text-[#0A0C0A] transition hover:bg-transparent hover:text-[#F5A623]"
              >
                ВОЙТИ В ПАНЕЛЬ
              </button>
            </div>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0C0A] font-sans text-[#D8DED8] selection:bg-[#F5A623] selection:text-[#0A0C0A]">
      <header className="border-b border-[#2A2E2A] bg-[#0C0E0C]">
        <div className="mx-auto flex max-w-350 items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-[#F5A623] bg-[#F5A623]/10">
              <Terminal size={16} className="text-[#F5A623]" />
            </span>
            <span>
              <span className="block font-mono text-[9px] tracking-[0.2em] text-[#7A827A]">
                MVD.RF / IITT
              </span>
              <span className="mt-1 block font-mono text-xs font-bold text-[#D8DED8]">
                ПАНЕЛЬ АДМИНИСТРАТОРА
              </span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => {
              setAuthorized(false);
              setPassword("");
            }}
            className="flex items-center gap-2 border border-[#2A2E2A] px-3 py-2 font-mono text-[10px] tracking-widest text-[#9AA39A] transition hover:border-[#F5A623] hover:text-[#F5A623]"
          >
            <LogOut size={14} />
            ВЫЙТИ
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-350 px-5 py-10 lg:px-8 lg:py-14">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.25em] text-[#F5A623]">
              // КОНФИГУРАЦИЯ САЙТА
            </p>
            <h1 className="text-3xl font-black uppercase tracking-tight text-[#E8EDE8] sm:text-4xl">
              УПРАВЛЕНИЕ
              <br className="sm:hidden" /> МЕРОПРИЯТИЕМ
            </h1>
          </div>
          <a
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#9AA39A] transition hover:text-[#F5A623]"
          >
            <ArrowLeft size={14} />
            ОТКРЫТЬ САЙТ
          </a>
        </div>

        <div className="mb-8 border border-[#2A2E2A] bg-[#0C0E0C] px-4 py-3 font-mono text-xs leading-relaxed text-[#9AA39A]">
          <span className="text-[#F5A623]">DATA SOURCE / </span>
          Данные загружаются с сервера и сохраняются в базе данных.
        </div>

        <section className={`${panelClassName} mb-8`}>
          <div className="border-b border-[#2A2E2A] px-5 py-4">
            <p className="font-mono text-xs tracking-[0.18em] text-[#F5A623]">
              01 / ДАТА И ВРЕМЯ СОБЫТИЯ
            </p>
          </div>
          <div className="grid gap-5 p-5 sm:grid-cols-2">
            <label className={labelClassName}>
              ДАТА
              <input
                type="text"
                value={content.date}
                onChange={(event) => {
                  setContent((current) => ({
                    ...current,
                    date: event.target.value,
                  }));
                  setMessage("");
                }}
                className={fieldClassName}
              />
            </label>
            <label className={labelClassName}>
              ВРЕМЯ НАЧАЛА
              <input
                type="time"
                value={content.time}
                onChange={(event) => {
                  setContent((current) => ({
                    ...current,
                    time: event.target.value,
                  }));
                  setMessage("");
                }}
                className={fieldClassName}
              />
            </label>
          </div>
        </section>

        <section className={`${panelClassName} mb-8`}>
          <div className="flex items-center justify-between border-b border-[#2A2E2A] px-5 py-4">
            <p className="font-mono text-xs tracking-[0.18em] text-[#F5A623]">
              02 / ПРОГРАММА МЕРОПРИЯТИЯ
            </p>
            <button
              type="button"
              onClick={addProgramItem}
              className="inline-flex items-center gap-2 border border-[#F5A623] px-3 py-2 font-mono text-xs text-[#F5A623] transition hover:bg-[#F5A623] hover:text-[#0A0C0A]"
            >
              <Plus size={14} />
              ДОБАВИТЬ
            </button>
          </div>
          <div className="divide-y divide-[#2A2E2A]">
            {content.program.length === 0 && (
              <p className="p-5 font-mono text-sm text-[#7A827A]">
                Программа пока пуста. Нажмите «ДОБАВИТЬ», чтобы создать первый
                блок.
              </p>
            )}
            {content.program.map((item, index) => (
              <div
                key={`${item.time}-${index}`}
                className="relative grid gap-4 p-5 lg:grid-cols-[10rem_1fr_1fr]"
              >
                <button
                  type="button"
                  onClick={() => removeProgramItem(index)}
                  aria-label={`Удалить блок ${index + 1}`}
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-[#2A2E2A] text-[#7A827A] transition hover:border-red-500 hover:text-red-300"
                >
                  <Trash2 size={15} />
                </button>
                <label className={labelClassName}>
                  ВРЕМЯ / БЛОК {String(index + 1).padStart(2, "0")}
                  <input
                    type="time"
                    value={item.time}
                    onChange={(event) =>
                      updateProgramItem(index, "time", event.target.value)
                    }
                    className={fieldClassName}
                  />
                </label>
                <label className={labelClassName}>
                  НАЗВАНИЕ
                  <input
                    value={item.title}
                    onChange={(event) =>
                      updateProgramItem(index, "title", event.target.value)
                    }
                    className={fieldClassName}
                  />
                </label>
                <label className={`${labelClassName} pr-12`}>
                  МЕСТО
                  <input
                    value={item.place}
                    onChange={(event) =>
                      updateProgramItem(index, "place", event.target.value)
                    }
                    className={fieldClassName}
                  />
                </label>
                <label
                  className={`${labelClassName} lg:col-start-2 lg:col-end-4`}
                >
                  ОПИСАНИЕ
                  <textarea
                    rows={3}
                    value={item.description}
                    onChange={(event) =>
                      updateProgramItem(
                        index,
                        "description",
                        event.target.value,
                      )
                    }
                    className={fieldClassName}
                  />
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className={`${panelClassName} mb-8`}>
          <div className="flex items-center justify-between border-b border-[#2A2E2A] px-5 py-4">
            <p className="font-mono text-xs tracking-[0.18em] text-[#F5A623]">
              03 / НАПРАВЛЕНИЯ ПОДГОТОВКИ
            </p>
            <button
              type="button"
              onClick={addSpecialization}
              className="inline-flex items-center gap-2 border border-[#F5A623] px-3 py-2 font-mono text-xs text-[#F5A623] transition hover:bg-[#F5A623] hover:text-[#0A0C0A]"
            >
              <Plus size={14} />
              ДОБАВИТЬ
            </button>
          </div>
          <div className="divide-y divide-[#2A2E2A]">
            {content.specializations.length === 0 && (
              <p className="p-5 font-mono text-sm text-[#7A827A]">
                Направления пока не добавлены. Нажмите «ДОБАВИТЬ», чтобы создать
                специализацию.
              </p>
            )}
            {content.specializations.map((item, index) => (
              <div
                key={item.id}
                className="relative grid gap-4 p-5 sm:grid-cols-2"
              >
                <button
                  type="button"
                  onClick={() => removeSpecialization(index)}
                  aria-label={`Удалить направление ${index + 1}`}
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-[#2A2E2A] text-[#7A827A] transition hover:border-red-500 hover:text-red-300"
                >
                  <Trash2 size={15} />
                </button>
                <label className={labelClassName}>
                  КОРОТКОЕ НАЗВАНИЕ / {String(index + 1).padStart(2, "0")}
                  <input
                    value={item.short}
                    onChange={(event) =>
                      updateSpecialization(index, "short", event.target.value)
                    }
                    className={fieldClassName}
                  />
                </label>
                <label className={labelClassName}>
                  КОД СПЕЦИАЛЬНОСТИ
                  <input
                    value={item.code}
                    onChange={(event) =>
                      updateSpecialization(index, "code", event.target.value)
                    }
                    className={fieldClassName}
                  />
                </label>
                <label className={`${labelClassName} sm:col-span-2`}>
                  НАЗВАНИЕ НАПРАВЛЕНИЯ
                  <input
                    value={item.title}
                    onChange={(event) =>
                      updateSpecialization(index, "title", event.target.value)
                    }
                    className={fieldClassName}
                  />
                </label>
                <label className={`${labelClassName} sm:col-span-2`}>
                  СПЕЦИАЛЬНОСТЬ
                  <input
                    value={item.specialty}
                    onChange={(event) =>
                      updateSpecialization(
                        index,
                        "specialty",
                        event.target.value,
                      )
                    }
                    className={fieldClassName}
                  />
                </label>
                <label className={`${labelClassName} sm:col-span-2`}>
                  ОПИСАНИЕ
                  <textarea
                    rows={3}
                    value={item.desc}
                    onChange={(event) =>
                      updateSpecialization(index, "desc", event.target.value)
                    }
                    className={fieldClassName}
                  />
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className={`${panelClassName} mb-8`}>
          <div className="flex items-center justify-between border-b border-[#2A2E2A] px-5 py-4">
            <p className="font-mono text-xs tracking-[0.18em] text-[#F5A623]">
              05 / АРХИВ
            </p>
            <button
              type="button"
              onClick={addPhoto}
              className="inline-flex items-center gap-2 border border-[#F5A623] px-3 py-2 font-mono text-xs text-[#F5A623] transition hover:bg-[#F5A623] hover:text-[#0A0C0A]"
            >
              <Plus size={14} />
              ДОБАВИТЬ
            </button>
          </div>
          <div className="divide-y divide-[#2A2E2A]">
            {content.photos.length === 0 && (
              <p className="p-5 font-mono text-sm text-[#7A827A]">
                Фотографии пока не добавлены.
              </p>
            )}
            {content.photos.map((item, index) => (
              <div
                key={`${item.src}-${index}`}
                className="relative grid gap-4 p-5 sm:grid-cols-2"
              >
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  aria-label={`Удалить фотографию ${index + 1}`}
                  className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-[#2A2E2A] text-[#7A827A] transition hover:border-red-500 hover:text-red-300"
                >
                  <Trash2 size={15} />
                </button>
                <label className={`${labelClassName} sm:col-span-2`}>
                  ФОТО / {String(index + 1).padStart(2, "0")}
                  {item.src && (
                    <img
                      src={resolveAssetUrl(item.src)}
                      alt={item.cap}
                      className="mt-2 h-40 w-full border border-[#2A2E2A] object-cover"
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) =>
                      void handlePhotoUpload(index, event.target.files?.[0])
                    }
                    className={fieldClassName}
                  />
                </label>
                <label className={`${labelClassName} sm:col-span-2`}>
                  ПОДПИСЬ К ФОТО
                  <input
                    value={item.cap}
                    onChange={(event) =>
                      updatePhoto(index, "cap", event.target.value)
                    }
                    placeholder="ЗАГОЛОВОК ФОТО"
                    className={fieldClassName}
                  />
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className={`${panelClassName} mb-8`}>
          <div className="flex flex-col gap-4 border-b border-[#2A2E2A] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[#F5A623]">
                06 / СПИСОК ЗАЯВОК
              </p>
              <p className="mt-2 font-mono text-xs text-[#7A827A]">
                {registrations.length} записей · серверная база данных
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleExport}
                disabled={isExporting || isClearingRegistrations}
                className="inline-flex items-center justify-center gap-2 border border-[#F5A623] px-4 py-3 font-mono text-xs font-bold tracking-widest text-[#F5A623] transition hover:bg-[#F5A623] hover:text-[#0A0C0A] disabled:cursor-wait disabled:opacity-50"
              >
                <Download size={15} />
                {isExporting ? "ФОРМИРОВАНИЕ..." : "СКАЧАТЬ .DOCX"}
              </button>
              <button
                type="button"
                onClick={handleClearRegistrations}
                disabled={
                  registrations.length === 0 ||
                  isExporting ||
                  isClearingRegistrations
                }
                className="inline-flex items-center justify-center gap-2 border border-red-500/60 px-4 py-3 font-mono text-xs font-bold tracking-widest text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={15} />
                {isClearingRegistrations ? "ОЧИСТКА..." : "ОЧИСТИТЬ СПИСОК"}
              </button>
            </div>
          </div>
          <div className="max-h-64 overflow-y-auto p-5">
            {registrations.length ? (
              <ol className="space-y-2 font-mono text-sm text-[#D8DED8]">
                {registrations.map((name, index) => (
                  <li key={`${name}-${index}`} className="flex gap-3">
                    <span className="text-[#F5A623]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {name}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="font-mono text-sm text-[#7A827A]">
                Заявок пока нет. После отправки формы регистрации ФИО появятся
                здесь.
              </p>
            )}
          </div>
        </section>

        {error && (
          <p
            role="alert"
            className="mb-4 border border-red-500/60 bg-red-500/10 px-4 py-3 font-mono text-xs text-red-300"
          >
            {error}
          </p>
        )}
        {message && (
          <p
            role="status"
            className="mb-4 border border-[#F5A623]/50 bg-[#F5A623]/5 px-4 py-3 font-mono text-xs text-[#F5A623]"
          >
            {message}
          </p>
        )}

        <div className="flex flex-col gap-3 border-t border-[#2A2E2A] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl font-mono text-[10px] leading-relaxed text-[#626A62]">
            Настройки применятся к публичной странице после сохранения. Для
            реальной авторизации и синхронизации подключите сервер и базу
            данных.
          </p>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-2 border border-[#F5A623] bg-[#F5A623] px-6 py-3 font-mono text-xs font-bold tracking-widest text-[#0A0C0A] transition hover:bg-transparent hover:text-[#F5A623]"
          >
            <Save size={15} />
            СОХРАНИТЬ ИЗМЕНЕНИЯ
          </button>
        </div>
      </div>
    </main>
  );
}

export default Admin;
