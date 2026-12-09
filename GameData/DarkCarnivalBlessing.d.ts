// AUTO-GENERATED - do not edit.
/**
 * A node of the Dark Carnival blessing tree an account activates between games
 * (`DarkCarnivalSDK.Blessings`). Its numbers are the game's data for the node.
 */
declare class DarkCarnivalBlessing {
	/** Its name in the tree: `starting_gold_1`. */
	public readonly Name: string
	/** The id the Game Coordinator knows the blessing by. */
	public readonly ID: number
	/** The kind of bonus it gives, as the game names it: `bonus_starting_gold`. */
	public readonly Type: string
	/** Blessing points it takes; the account has as many as its blessing level. */
	public readonly Cost: number
	/** How much of its kind of bonus it gives. */
	public readonly Value: number
	/** Whether it can be activated with none of the blessings it is linked to active. */
	public readonly IsStart: boolean
	/**
	 * The localization token of the path of the tree it starts, without its `#`:
	 * `DOTA_Dark_Carnival_Blessings_Category_1`; empty for a blessing that starts none.
	 */
	public readonly PathTitle: string
	/** The file of its kind's icon: `panorama/images/…/starting_gold.vsvg_c`. */
	public readonly IconPath: string
	/** Where the tree draws it. */
	public readonly Position: Vector2
	/** The blessings it lets be activated once it is active. */
	public get Opens(): readonly DarkCarnivalBlessing[]
}
