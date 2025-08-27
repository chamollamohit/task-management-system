import React from "react";
import { AcceptedTask, FailedTask, CompletedTask, NewTask } from "../index";

function TaskList({ data }) {
    return (
        <div
            id="scrollbar-hidden"
            className="items-center justify-start flex-col md:flex-row flex gap-5 overflow-x-auto py-5 px-5 w-full  mt-10 rounded-2xl "
        >
            {data.map((task, idx) => {
                if (task.active) {
                    return <AcceptedTask key={idx} task={task} />;
                }
                if (task.newTask) {
                    return <NewTask key={idx} task={task} />;
                }
                if (task.completed) {
                    return <CompletedTask key={idx} task={task} />;
                }
                if (task.failed) {
                    return <FailedTask key={idx} task={task} />;
                }
            })}
        </div>
    );
}

export default TaskList;
