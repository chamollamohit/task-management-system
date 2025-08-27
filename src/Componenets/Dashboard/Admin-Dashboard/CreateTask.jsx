import React, { useContext, useState } from "react";
import { authContext } from "../../../Context/AuthContext";

function CreateTask({ data }) {
    const [taskTitle, setTaskTitle] = useState("");
    const [taskDescription, setTaskDescription] = useState("");
    const [taskDate, setTaskDate] = useState("");
    const [assignTo, setAssignTo] = useState("");
    const [category, setCategory] = useState("");

    const { userData, setUserData } = useContext(authContext);


    const submitHandler = (event) => {
        event.preventDefault();

        const TaskData = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            active: false,
            completed: false,
            failed: false,
            newTask: true,
        };
        
        const data = userData.employeData.map((user) => {
            if (user.firstName == assignTo) {
                user.tasks.push(TaskData);
                user.taskCounts.newTask += 1;
                return user
            }
            return user

        });
        
        setUserData({...userData, employeData: data });
        localStorage.setItem("employees", JSON.stringify(data));

        setAssignTo('')
        setTaskTitle('')
        setTaskDate('')
        setTaskDescription('')
        setCategory('')
    };
    return (
        <form
            onSubmit={(e) => submitHandler(e)}
            className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md max-w-lg ml-5 w-[50%]"
        >
            <h1 className="text-2xl font-semibold text-gray-800">
                Create Task
            </h1>

            <fieldset className="border border-gray-200 rounded-md p-4">
                <legend className="px-2 text-sm font-medium text-gray-500">
                    Task Title
                </legend>
                <input
                    type="text"
                    className="w-full mt-2 outline-none border-b border-gray-300 focus:border-indigo-500 py-1"
                    placeholder="Type here"
                    required
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                />
            </fieldset>

            <fieldset className="border border-gray-200 rounded-md p-4">
                <legend className="px-2 text-sm font-medium text-gray-500">
                    Task Details
                </legend>
                <textarea
                    className="w-full mt-2 outline-none border-b border-gray-300 focus:border-indigo-500 py-1 h-24 resize-none"
                    placeholder="Bio"
                    required
                    value={taskDescription}
                    onChange={(e) => setTaskDescription(e.target.value)}
                ></textarea>
            </fieldset>

            <fieldset className="border border-gray-200 rounded-md p-4">
                <legend className="px-2 text-sm font-medium text-gray-500">
                    Date
                </legend>
                <input
                    type="date"
                    required
                    className="w-full mt-2 outline-none border-b border-gray-300 focus:border-indigo-500 py-1"
                    value={taskDate}
                    onChange={(e) => setTaskDate(e.target.value)}
                />
            </fieldset>

            <fieldset className="border border-gray-200 rounded-md p-4">
                <legend className="px-2 text-sm font-medium text-gray-500">
                    Assign To
                </legend>
                <select
                    required
                    value={assignTo}
                    onChange={(e) => setAssignTo(e.target.value)}
                    className="select w-full mt-2 outline-none border-b border-gray-300 focus:border-indigo-500 py-1"
                >
                    <option value="" disabled={true}>
                        Select Employee
                    </option>
                    {data.map((employe) => (
                        <option key={employe.id}>{employe.firstName}</option>
                    ))}
                </select>
            </fieldset>

            <fieldset className="border border-gray-200 rounded-md p-4">
                <legend className="px-2 text-sm font-medium text-gray-500">
                    Category
                </legend>
                <input
                    type="text"
                    className="w-full mt-2 outline-none border-b border-gray-300 focus:border-indigo-500 py-1"
                    placeholder="Type here"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />
            </fieldset>
            <button
                type="submit"
                className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition duration-300"
            >
                Submit Task
            </button>
        </form>
    );
}

export default CreateTask;
