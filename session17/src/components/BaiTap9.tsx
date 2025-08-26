import React, { useEffect, useState, type ChangeEvent, type FormEvent } from "react";

type Task = { id: number; title: string; completed: boolean };
const LS_KEY = "tasks.todo"; // giữ nguyên

export default function TodoAppOneFile() {
    // ⬇️ BỎ try/catch – parse trực tiếp (yêu cầu của bạn)
    const [tasks, setTasks] = useState<Task[]>(() => {
        const raw = localStorage.getItem(LS_KEY);
        return raw ? (JSON.parse(raw) as Task[]) : [];
    });

    const [input, setInput] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        localStorage.setItem(LS_KEY, JSON.stringify(tasks));
    }, [tasks]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
        if (error) setError("");
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const name = input.trim();

        if (!name) {
            setError("Tên công việc không được để trống");
            return;
        }
        if (tasks.some(t => t.title.toLowerCase() === name.toLowerCase())) {
            setError("Công việc tên không được trùng lặp");
            return;
        }

        setTasks(prev => [...prev, { id: Date.now(), title: name, completed: false }]);
        setInput("");
    };

    const toggle = (id: number) => {
        setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
    };

    const askDelete = (id: number) => {
        if (window.confirm("Bạn có chắc muốn xoá công việc này?")) {
            setTasks(prev => prev.filter(t => t.id !== id));
        }
    };

    const done = tasks.filter(t => t.completed).length;

    return (
        <div>
            <h3>Danh sách công việc</h3>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Nhập tên công việc"
                    value={input}
                    onChange={handleChange}
                />
                <button type="submit">Thêm</button>
            </form>

            {error && <div>{error}</div>}

            <ul>
                {tasks.map(t => (
                    <li key={t.id}>
                        <input
                            type="checkbox"
                            checked={t.completed}
                            onChange={() => toggle(t.id)}
                        />
                        {t.completed ? <s>{t.title}</s> : <span>{t.title}</span>}{" "}
                        <button onClick={() => askDelete(t.id)}>Xoá</button>
                    </li>
                ))}
            </ul>

            <div>Công việc đã hoàn thành: {done} / {tasks.length}</div>
        </div>
    );
}
