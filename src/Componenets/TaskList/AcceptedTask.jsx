import React from "react";

function AcceptedTask({ task }) {
    return (
        <div
            key={task.category}
            className="flex-shrink-0 p-4 h-full w-[350px] bg-amber-400 rounded-xl"
        >
            <div className="flex justify-between items-center">
                <h3 className="bg-red-500 px-3 py-1 rounded">
                    {task.category}
                </h3>
                {task.completed ? (
                    <h3 className="bg-green-500 px-3 py-1 rounded">
                        Completed
                    </h3>
                ) : (
                    <h3 className="bg-red-500 px-3 py-1 rounded">Pending</h3>
                )}
                <h4 className="bg-green-500 px-3 py-1 rounded">
                    {task.taskDate}
                </h4>
            </div>
            <h2 className="mt-5 text-xl font-semibold">{task.taskTitle}</h2>
            <p className="text-sm mt-2">{task.taskDescription}</p>

            <div className="flex gap-2 items-center mt-4">
                <button
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                    onClick={() => alert("Mark as Failed clicked!")}
                >
                    Mark as Failed
                </button>

                <button
                    className="bg-green-500 text-white px-4 py-2 rounded-lg"
                    onClick={() => alert("Mark as Completed clicked!")}
                >
                    Mark as Completed
                </button>
            </div>
        </div>
    );
}

export default AcceptedTask;
