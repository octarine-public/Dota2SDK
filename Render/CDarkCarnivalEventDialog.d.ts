// AUTO-GENERATED - do not edit.
/**
 * The dialog a Dark Carnival event NPC opens over the HUD while it is the player's
 * `DarkCarnivalPlayerData.ActiveEventNPC`: one card per option of its
 * `DarkCarnivalEventNPC.GetPlayerOptions`, in their order, the one that dismisses it included.
 * The cards stay laid out while the dialog fades, so read them only while that NPC is active.
 */
interface CDarkCarnivalEventDialog extends CHUDSection {
	/** The card of the option at `index`; undefined while it is not laid out or hidden. */
	Option(index: number): Nullable<Rectangle>
	/**
	 * The panel of the card {@link CDarkCarnivalEventDialog.Option} measures, for a script's own
	 * panels to go on it. Undefined while the dialog shows no such card. Main thread only.
	 * @example
	 * const card = GUIInfo.DarkCarnivalEventDialog.OptionPanel(0)
	 * const note = card?.FindChild("my_note") ?? card?.CreateChild("Label", "my_note")
	 */
	OptionPanel(index: number): Nullable<Panel>
	DebugDraw(): void
}
