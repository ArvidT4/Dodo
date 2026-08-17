export const INITIAL_STATE = {
    none: "border bg-white border-pink-600 p-4 pl-6 pr-6 rounded-l-3xl",
    daily: "border-t border-pink-600 border-b border-r p-4 pl-6 pr-6 rounded bg-white",
    seven: "border-t border-pink-600 border-b pl-6 pr-6 p-4 bg-white",
    thirty: "border border-pink-600 p-4 pl-6 pr-6 rounded-r-3xl bg-white",
    noneText: "text-pink-600",
    dailyText: "text-pink-600",
    sevenText: "text-pink-600",
    thirtyText: "text-pink-600"
}

export const classReducer = (state, action) => {
    switch (action.type) {
        case "none": {
            return {
                none: "border bg-pink-600 border-pink-600 p-4 pl-6 pr-6 rounded-l-3xl",
                daily: "border-t border-pink-600 border-b border-r bg-white p-4 pl-6 pr-6",
                seven: "border-t border-pink-600 border-b pl-6 pr-6 p-4 bg-white",
                thirty: "border border-pink-600 p-4 pl-6 pr-6 rounded-r-3xl bg-white",
                noneText: "text-white",
                dailyText: "text-pink-600",
                sevenText: "text-pink-600",
                thirtyText: "text-pink-600"
            }
        }
        case "daily": {
            return {
                none: "border bg-white border-pink-600 p-4 pl-6 pr-6 rounded-l-3xl",
                daily: "bg-pink-600 border-t border-pink-600 border-b border-r p-4 pl-6 pr-6",
                seven: "border-t border-pink-600 border-b pl-6 pr-6 p-4 bg-white",
                thirty: "border border-pink-600 p-4 pl-6 pr-6 rounded-r-3xl bg-white",
                noneText: "text-pink-600",
                dailyText: "text-white",
                sevenText: "text-pink-600",
                thirtyText: "text-pink-600"
            }
        }
        case "seven": {
            return {
                none: "border bg-white border-pink-600 p-4 pl-6 pr-6 rounded-l-3xl",
                daily: "border-t border-pink-600 border-b border-r p-4 pl-6 pr-6 bg-white",
                seven: "border-t bg-pink-600 border-pink-600 border-b pl-6 pr-6 p-4",
                thirty: "border border-pink-600 p-4 pl-6 pr-6 rounded-r-3xl bg-white",
                noneText: "text-pink-600",
                dailyText: "text-pink-600",
                sevenText: "text-white",
                thirtyText: "text-pink-600"
            }
        }
        case "thirty": {
            return {
                none: "border bg-white border-pink-600 p-4 pl-6 pr-6 rounded-l-3xl",
                daily: "border-t border-pink-600 border-b border-r p-4 pl-6 pr-6 bg-white",
                seven: "border-t border-pink-600 border-b pl-6 pr-6 p-4 bg-white",
                thirty: "border bg-pink-600 border-pink-600 p-4 pl-6 pr-6 rounded-r-3xl",
                noneText: "text-pink-600",
                dailyText: "text-pink-600",
                sevenText: "text-pink-600",
                thirtyText: "text-white"
            }
        }
        case "unSelect": {
            return {
                none: "border bg-white border-pink-600 p-4 pl-6 pr-6 rounded-l-3xl",
                daily: "border-t border-pink-600 border-b border-r p-4 pl-6 pr-6 bg-white",
                seven: "border-t border-pink-600 border-b pl-6 pr-6 p-4 bg-white",
                thirty: "border border-pink-600 p-4 pl-6 pr-6 rounded-r-3xl bg-white",
                noneText: "text-pink-600",
                dailyText: "text-pink-600",
                sevenText: "text-pink-600",
                thirtyText: "text-pink-600"
            }
        }
        default: {
            return state
        }
    }
}