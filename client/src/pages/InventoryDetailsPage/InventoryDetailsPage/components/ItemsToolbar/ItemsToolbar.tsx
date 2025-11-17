import ToolbarButton from "./ToolbarButton";
import { useState } from "react";
import "./Toolbar.css";
import { isLoggedIn, isOwner } from "../../../../../helpers/auth";
import { sendIssue } from "../../../../../api/powerAutomate";
import { getUser } from "../../../../../helpers/auth";
const ItemsToolbar = ({
  onCreated: _onCreated,   // unused
  loadItems: _loadItems,   // unused
  deleteSelected,
  disableDelete,
  ownerId,
  inventoryTitle
}) => {
  const [_showForm, setShowForm] = useState(false);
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
                    onSubmit={async (e) => {
                      e.preventDefault();

                      // собираем JSON
                      const issueData = {
                        reportedBy: getUser()?.email, // ← если у тебя иначе, поменяй
                        inventory: inventoryTitle,
                        summary,
                        priority,
                        link: window.location.href,
                      };

                      console.log("Sending issue:", issueData);

                      setIsSubmitted(true);

                      try {
                        await sendIssue(issueData);
                      } catch (err) {
                        console.error("Ticket failed:", err);
                      }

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
