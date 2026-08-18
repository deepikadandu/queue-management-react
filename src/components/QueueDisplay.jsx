import React from "react";

function QueueDisplay({ queue, onUpdateStatus, onRemove }) {
  return (
    <div className="w-full max-w-md bg-white p-6 rounded-lg shadow-lg border border-indigo-600">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Customer Queue
      </h2>

      {queue.length === 0 ? (
        <p className="text-center text-gray-500">
          No customers data.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {queue.map((customer) => (
            <div
              key={customer.id}
              className="border border-gray-300 rounded-md p-4"
            >
              <h3 className="font-bold">
                {customer.name}
              </h3>

              <p className="text-gray-600">
                Service: {customer.service}
              </p>

              <p className="text-gray-600">
                Status: {customer.status}
              </p>

              <div className="flex gap-2 mt-3">
                {customer.status === "waiting" && (
                  <button
                    onClick={() =>
                      onUpdateStatus(customer.id, "serving")
                    }
                    className="bg-green-500 text-white px-3 py-2 rounded-md"
                  >
                    Serve
                  </button>
                )}

                {customer.status === "serving" && (
                  <button
                    onClick={() =>
                      onUpdateStatus(customer.id, "completed")
                    }
                    className="bg-blue-500 text-white px-3 py-2 rounded-md"
                  >
                    Complete
                  </button>
                )}

                  <button
                    onClick={() =>
                      onRemove(customer.id)
                    }
                    className="bg-red-500 text-white px-3 py-2 rounded-md"
                  >
                    Remove
                  </button>
                
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default QueueDisplay;