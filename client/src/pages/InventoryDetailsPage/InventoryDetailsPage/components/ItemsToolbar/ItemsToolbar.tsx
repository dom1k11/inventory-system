import ToolbarButton from "./ToolbarButton";
import { useState } from "react";
import "./Toolbar.css";
import AddItemForm from "../AddItemForm/AddItemForm";
import { isLoggedIn, isOwner } from "../../../../../helpers/auth";

const ItemsToolbar = ({ onCreated, deleteSelected, disableDelete, loadItems, ownerId }) => {
  const [showForm, setShowForm] = useState(false);
  const [showTicketForm, setShowTicketForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ticket state
  const [summary, setSummary] = useState("");
  const [priority, setPriority] = useState("Average");

  if (!isLoggedIn()) return null;
  if (!isOwner(ownerId)) return null;

  return (
    <>
      <nav className="toolbar-container">
        <div className="btn-toolbar-left" id="items-toolbar">
          <ToolbarButton
            onClick={() => setShowForm(true)}
            label="New Item"
            variant="btn btn-success"
            disabled={!isOwner(ownerId)}
          />
          <ToolbarButton
            onClick={deleteSelected}
            label="Delete items"
            variant="btn btn-danger"
            disabled={disableDelete}
          />
          <ToolbarButton
            onClick={() => setShowTicketForm(true)}
            label="Create support ticket"
            variant="btn btn-warning"
            disabled={false}
          />
        </div>
      </nav>

      {/* -------- Add Item Modal -------- */}
      {showForm && (
        <>
          <div className="modal-backdrop fade show" onClick={() => setShowForm(false)}></div>

          <div className="modal d-block" tabIndex={-1} onClick={() => setShowForm(false)}>
            <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add Item</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowForm(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <AddItemForm
                    onCreated={onCreated}
                    onClose={() => setShowForm(false)}
                    loadItems={loadItems}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* -------- Support Ticket Modal (Salesforce style) -------- */}
      {showTicketForm && (
        <>
          <div className="modal-backdrop fade show" onClick={() => setShowTicketForm(false)} />

          <div className="modal d-block" tabIndex={-1} onClick={() => setShowTicketForm(false)}>
            <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Create Support Ticket</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowTicketForm(false)}
                  />
                </div>

                <div className="modal-body">
                  <form
                    className="p-4 border rounded bg-light"
                    onSubmit={(e) => {
                      e.preventDefault();
                      console.log("Ticket:", { summary, priority });

                      setIsSubmitted(true);

                      setTimeout(() => {
                        setIsSubmitted(false);
                        setShowTicketForm(false);
                        setSummary("");
                        setPriority("Average");
                      }, 1000);
                    }}
                  >
                    <div className="mb-3">
                      <label htmlFor="ticket-summary" className="form-label">
                        Summary
                      </label>
                      <textarea
                        id="ticket-summary"
                        className="form-control"
                        value={summary}
                        onChange={(e) => setSummary(e.target.value)}
                        placeholder="Describe your issue…"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="ticket-priority" className="form-label">
                        Priority
                      </label>
                      <select
                        id="ticket-priority"
                        className="form-select"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        required
                      >
                        <option value="High">High</option>
                        <option value="Average">Average</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className={`btn w-100 ${isSubmitted ? "btn-outline-success" : "btn-warning"}`}
                      disabled={isSubmitted}
                    >
                      {isSubmitted ? "Created ✓" : "Submit Ticket"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ItemsToolbar;
