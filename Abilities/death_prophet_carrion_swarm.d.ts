// AUTO-GENERATED - do not edit.
declare class death_prophet_carrion_swarm extends Ability implements INuke {
	/** The cast that this Crypt Swarm particle describes, once its flight control points arrive. */
	public ReadSwarmFlight(particle: NetworkedParticle): Nullable<{
		Origin: Vector3
		End: Vector3
		Speed: number
		StartRadius: number
		EndRadius: number
	}>
	public GetShapeTimeline(input: PredictionInput, output: PredictionOutput): IShapeTimeline
	public get FrontLead(): number
	public get ThreatReach(): number
	public get EndRadius(): number
	/** The swarm is round: it takes a unit until the whole of it is past. */
	public PassesFor(hull: number): number
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseCastRangeForLevel(level: number): number
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	public GetBaseRangeForLevel(level: number): number
}
