// AUTO-GENERATED - do not edit.
/**
 * Stampede on Centaur and each of his allies: at the highest speed there is, it tramples the
 * enemies within the ability's radius, each once a cast whoever runs through it.
 */
declare class modifier_centaur_stampede extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly IsGlobally = true
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public PostDataUpdate(): void
	/**
	 * The trample of `victim` as its bearer comes to it within `horizon` seconds, both on their way;
	 * one blow for all the bearers of a cast, the first to come.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
	public get IsPurgable(): boolean
}
