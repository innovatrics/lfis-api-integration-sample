/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export enum GenderType {
  Male = "Male",
  Female = "Female",
}

export enum FaceType {
  Regular = "Regular",
  AutoLearn = "AutoLearn",
}

export enum FaceState {
  New = "New",
  Extracting = "Extracting",
  Extracted = "Extracted",
  Error = "Error",
}

export enum FaceMaskStatus {
  Unknown = "Unknown",
  Mask = "Mask",
  NoMask = "NoMask",
}

export interface AddNewFaceRequest {
  imageData: FaceRegistrationImageData;
  faceDetectorConfig?: FaceDetectorConfig;
  faceDetectorResourceId?: string;
  templateGeneratorResourceId?: string;
  /** @default "predefined" */
  faceValidationMode?: string | null;
}

export interface AddNewPalmRequest {
  imageData: PalmRegistrationImageData;
  palmDetectorConfig?: PalmDetectorConfig;
  palmDetectorResourceId?: string;
}

export interface CropCoordinates {
  /** @format double */
  cropLeftTopX?: number;
  /** @format double */
  cropLeftTopY?: number;
  /** @format double */
  cropRightTopX?: number;
  /** @format double */
  cropRightTopY?: number;
  /** @format double */
  cropLeftBottomX?: number;
  /** @format double */
  cropLeftBottomY?: number;
  /** @format double */
  cropRightBottomX?: number;
  /** @format double */
  cropRightBottomY?: number;
}

export interface DetectionRequest {
  image: ImageData;
  /** @default "none" */
  pedestrianDetectorResourceId: string;
  pedestrianDetectorConfig?: PedestrianDetectorConfigCreateRequest;
  /** @default "none" */
  objectDetectorResourceId: string;
  objectDetectorConfig?: ObjectDetectorConfigCreateRequest;
  /** @default false */
  includeCrops?: boolean;
}

export interface DetectionResponse {
  pedestrians?: PedestrianInformation[] | null;
  objects?: ObjectInformation[] | null;
}

export interface Face {
  /** @format uuid */
  trackletId: string;
  /** @format int32 */
  quality: number;
  /** @format int32 */
  templateQuality: number | null;
  state: FaceState;
  /** @format uuid */
  imageDataId: string | null;
  /** @format date-time */
  processedAt: string | null;
  /** @format double */
  cropLeftTopX: number;
  /** @format double */
  cropLeftTopY: number;
  /** @format double */
  cropRightTopX: number;
  /** @format double */
  cropRightTopY: number;
  /** @format double */
  cropLeftBottomX: number;
  /** @format double */
  cropLeftBottomY: number;
  /** @format double */
  cropRightBottomX: number;
  /** @format double */
  cropRightBottomY: number;
  /** @format double */
  leftEyeX: number | null;
  /** @format double */
  leftEyeY: number | null;
  /** @format double */
  rightEyeX: number | null;
  /** @format double */
  rightEyeY: number | null;
  /** @format uuid */
  frameId: string;
  type: FaceType;
  /** @format double */
  age: number | null;
  /** @format double */
  gender: number | null;
  /** @format double */
  faceMaskConfidence: number | null;
  /** @format double */
  noseTipConfidence: number | null;
  faceMaskStatus: FaceMaskStatus;
  /** @format double */
  faceArea: number | null;
  /** @format double */
  size: number;
  /** @format int32 */
  faceOrder: number | null;
  /** @format int32 */
  facesOnFrameCount: number | null;
  /** @format double */
  faceAreaChange: number;
  /** @format double */
  yawAngle: number | null;
  /** @format double */
  pitchAngle: number | null;
  /** @format double */
  rollAngle: number | null;
  autolearnClusterType: string | null;
  /** @format double */
  sharpness: number | null;
  /** @format double */
  brightness: number | null;
  /** @format double */
  tintedGlasses: number | null;
  /** @format double */
  heavyFrame: number | null;
  /** @format double */
  glassStatus: number | null;
  /** @format uuid */
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string | null;
}

export interface FaceAttributes {
  /** @format double */
  cropLeftTopX: number;
  /** @format double */
  cropLeftTopY: number;
  /** @format double */
  cropRightTopX: number;
  /** @format double */
  cropRightTopY: number;
  /** @format double */
  cropLeftBottomX: number;
  /** @format double */
  cropLeftBottomY: number;
  /** @format double */
  cropRightBottomX: number;
  /** @format double */
  cropRightBottomY: number;
  /** @format int32 */
  quality: number;
  /** @format double */
  leftEyeX: number | null;
  /** @format double */
  leftEyeY: number | null;
  /** @format double */
  rightEyeX: number | null;
  /** @format double */
  rightEyeY: number | null;
  /** @format double */
  age: number;
  gender: GenderType;
  /** @format double */
  faceSize: number;
  /** @format double */
  faceMaskConfidence: number | null;
  /** @format double */
  noseTipConfidence: number | null;
  faceMaskStatus: FaceMaskStatus;
  /** @format double */
  sharpness: number | null;
  /** @format double */
  brightness: number | null;
  /** @format double */
  tintedGlasses: number | null;
  /** @format double */
  heavyFrame: number | null;
  /** @format double */
  glassStatus: number | null;
  /** @format double */
  pitchAngle: number | null;
  /** @format double */
  yawAngle: number | null;
  /** @format double */
  rollAngle: number | null;
  /** @format double */
  faceArea: number;
  /** @format int32 */
  templateQuality: number;
  /** @format int32 */
  faceOrder: number;
}

export interface FaceDetectorConfig {
  /**
   * @format int32
   * @default 35
   */
  minFaceSize?: number;
  /**
   * @format int32
   * @default 600
   */
  maxFaceSize?: number;
  /**
   * @format int32
   * @default 20
   */
  maxFaces?: number;
  /**
   * @format int32
   * @default 450
   */
  confidenceThreshold?: number;
}

export interface FaceMaskConfidenceRequest {
  /**
   * @format double
   * @default 3000
   */
  faceMaskThreshold: number;
}

export interface FacePagedCollection {
  /** @format int32 */
  totalItemsCount: number | null;
  items: Face[];
  /** @format int32 */
  pageSize: number;
  /** @format int32 */
  pageNumber: number;
  previousPage: string | null;
  nextPage: string | null;
}

export interface FaceProbe {
  image: ImageData;
  faceDetectorConfig?: FaceSearchDetectorConfig;
  /** @default "cpu" */
  faceDetectorResourceId?: string;
  /** @default "cpu" */
  templateGeneratorResourceId?: string;
}

export interface FaceRegistrationImageData {
  /**
   * @format uuid
   * @default null
   */
  faceId?: string | null;
  /**
   * @format byte
   * @default ""
   */
  data: string;
}

export interface FaceSearchDetectorConfig {
  /**
   * @format int32
   * @default 35
   */
  minFaceSize?: number;
  /**
   * @format int32
   * @default 600
   */
  maxFaceSize?: number;
  /**
   * @format int32
   * @default 450
   */
  confidenceThreshold?: number;
}

export interface FaceWatchlistMemberLinkingRequest {
  /** @format uuid */
  faceId: string;
  /** @default "predefined" */
  faceValidationMode: string;
}

export interface FaceWatchlistMemberRemoveRequest {
  /** @format uuid */
  faceId: string;
}

export interface FailReason {
  reasonMessage?: string | null;
}

export interface ImageData {
  /**
   * @format byte
   * @default ""
   */
  data: string;
}

export interface Label {
  /**
   * @minLength 0
   * @maxLength 128
   */
  key?: string | null;
  /**
   * @minLength 0
   * @maxLength 256
   */
  value?: string | null;
}

export interface LivenessSpoofCheck {
  performed?: boolean;
  passed?: boolean;
  /** @format double */
  score?: number;
  notPerformedReasons?: FailReason[] | null;
}

export interface ObjectDetectorConfigCreateRequest {
  /**
   * @format double
   * @default 40
   */
  minObjectSize?: number;
  /**
   * @format double
   * @default 2000
   */
  maxObjectSize?: number;
  /**
   * @format int32
   * @default 20
   */
  maxObjects?: number;
  /**
   * @format int32
   * @default 5000
   */
  confidenceThreshold?: number;
  objectTypesConfiguration?: ObjectTypesForDetection;
}

export interface ObjectInformation {
  type?: string | null;
  /** @format int32 */
  objectOrderOnFrameForType?: number;
  /** @format byte */
  cropImage?: string | null;
  /** @format double */
  quality?: number;
  /** @format double */
  size?: number;
  cropCoordinates?: CropCoordinates;
}

export interface ObjectTypesForDetection {
  /** @default false */
  detectCar?: boolean;
  /** @default false */
  detectBus?: boolean;
  /** @default false */
  detectTruck?: boolean;
  /** @default false */
  detectMotorcycle?: boolean;
  /** @default false */
  detectBicycle?: boolean;
  /** @default false */
  detectBoat?: boolean;
  /** @default false */
  detectAirplane?: boolean;
  /** @default false */
  detectTrain?: boolean;
  /** @default false */
  detectBird?: boolean;
  /** @default false */
  detectCat?: boolean;
  /** @default false */
  detectDog?: boolean;
  /** @default false */
  detectHorse?: boolean;
  /** @default false */
  detectSheep?: boolean;
  /** @default false */
  detectCow?: boolean;
  /** @default false */
  detectBear?: boolean;
  /** @default false */
  detectElephant?: boolean;
  /** @default false */
  detectGiraffe?: boolean;
  /** @default false */
  detectZebra?: boolean;
  /** @default false */
  detectSuitcase?: boolean;
  /** @default false */
  detectBackpack?: boolean;
  /** @default false */
  detectHandbag?: boolean;
  /** @default false */
  detectUmbrella?: boolean;
  /** @default false */
  detectKnife?: boolean;
}

export interface Palm {
  /** @format uuid */
  trackletId: string;
  /** @format int32 */
  quality: number;
  /** @format uuid */
  imageDataId: string | null;
  /** @format uuid */
  frameId: string;
  /** @format date-time */
  processedAt: string | null;
  /** @format double */
  cropLeftTopX: number;
  /** @format double */
  cropLeftTopY: number;
  /** @format double */
  cropRightTopX: number;
  /** @format double */
  cropRightTopY: number;
  /** @format double */
  cropLeftBottomX: number;
  /** @format double */
  cropLeftBottomY: number;
  /** @format double */
  cropRightBottomX: number;
  /** @format double */
  cropRightBottomY: number;
  /** @format double */
  size: number;
  /** @format uuid */
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string | null;
}

export interface PalmDetectorConfig {
  /**
   * @format int32
   * @default 200
   */
  minPalmSize?: number;
  /**
   * @format int32
   * @default 1200
   */
  maxPalmSize?: number;
  /**
   * @format int32
   * @default 20
   */
  maxPalms?: number;
  /**
   * @format int32
   * @default 5000
   */
  confidenceThreshold?: number;
}

export interface PalmPagedCollection {
  /** @format int32 */
  totalItemsCount: number | null;
  items: Palm[];
  /** @format int32 */
  pageSize: number;
  /** @format int32 */
  pageNumber: number;
  previousPage: string | null;
  nextPage: string | null;
}

export interface PalmRegistrationImageData {
  /**
   * @format uuid
   * @default null
   */
  palmId?: string | null;
  /**
   * @format byte
   * @default ""
   */
  data: string;
}

export interface PalmWatchlistMemberLinkingRequest {
  /** @format uuid */
  palmId: string;
}

export interface PalmWatchlistMemberRemoveRequest {
  /** @format uuid */
  palmId: string;
}

export interface PedestrianDetectorConfigCreateRequest {
  /**
   * @format double
   * @default 80
   */
  minPedestrianSize?: number | null;
  /**
   * @format double
   * @default 2000
   */
  maxPedestrianSize?: number | null;
  /**
   * @format int32
   * @default 20
   */
  maxPedestrians?: number | null;
  /**
   * @format int32
   * @default 2500
   */
  confidenceThreshold?: number | null;
}

export interface PedestrianInformation {
  /** @format int32 */
  pedestrianOrder?: number;
  /** @format byte */
  cropImage?: string | null;
  /** @format double */
  quality?: number;
  /** @format double */
  size?: number;
  cropCoordinates?: CropCoordinates;
}

export interface ProblemDetails {
  type?: string | null;
  title?: string | null;
  /** @format int32 */
  status?: number | null;
  detail?: string | null;
  instance?: string | null;
  [key: string]: any;
}

export interface RegisterWatchlistMemberRequest {
  /** @default "" */
  id: string;
  /** @minItems 1 */
  images: RegistrationImageData[];
  /**
   * @minItems 1
   * @default ["sample_watchlist_id"]
   */
  watchlistIds: string[];
  faceDetectorConfig?: FaceDetectorConfig;
  /** @default "cpu" */
  faceDetectorResourceId?: string | null;
  /** @default "cpu" */
  templateGeneratorResourceId?: string | null;
  /** @default false */
  keepAutoLearnPhotos?: boolean;
  displayName?: string | null;
  fullName?: string | null;
  note?: string | null;
  /** @default null */
  labels?: Label[] | null;
  /** @default "predefined" */
  faceValidationMode?: string | null;
  /** @default "cpu" */
  palmDetectorResourceId?: string | null;
  palmDetectorConfig?: PalmDetectorConfig;
}

export interface RegistrationImageData {
  /** @default "Face" */
  modality?: string | null;
  /**
   * @format uuid
   * @default null
   */
  faceId?: string | null;
  /**
   * @format uuid
   * @default null
   */
  palmId?: string | null;
  /**
   * @format byte
   * @default ""
   */
  data: string;
}

export interface SearchByImageSpoofResult {
  performed?: boolean;
  passed?: boolean;
  distantLivenessSpoofCheck?: WatchlistLivenessSpoofCheck;
  nearbyLivenessSpoofCheck?: WatchlistLivenessSpoofCheck;
}

export interface SearchByPalmInWatchlistByTemplateRequest {
  /** @format byte */
  template: string;
  /** @default ["sample_watchlist_id"] */
  watchlistIds?: string[] | null;
  /**
   * @format int32
   * @default 75
   */
  threshold?: number;
  /**
   * @format int32
   * @default 1
   */
  maxResultCount?: number;
}

export interface SearchByPalmInWatchlistByTemplateResponse {
  matchResults: SearchResult[];
}

export interface SearchByPalmInWatchlistRequest {
  image: ImageData;
  /** @default ["sample_watchlist_id"] */
  watchlistIds?: string[] | null;
  /**
   * @format int32
   * @default 75
   */
  threshold?: number;
  /**
   * @format int32
   * @default 1
   */
  maxResultCount?: number;
  palmDetectorConfig?: PalmDetectorConfig;
  /** @default "cpu" */
  palmDetectorResourceId?: string;
}

export interface SearchByPalmInWatchlistResponse {
  matchResults: SearchResult[];
  /** @format double */
  quality: number;
  /** @format double */
  cropLeftTopX: number;
  /** @format double */
  cropLeftTopY: number;
  /** @format double */
  cropRightTopX: number;
  /** @format double */
  cropRightTopY: number;
  /** @format double */
  cropLeftBottomX: number;
  /** @format double */
  cropLeftBottomY: number;
  /** @format double */
  cropRightBottomX: number;
  /** @format double */
  cropRightBottomY: number;
  /** @format double */
  size: number;
}

export interface SearchInWatchlistByTemplateRequest {
  /** @format byte */
  template: string;
  /** @default ["sample_watchlist_id"] */
  watchlistIds?: string[] | null;
  /**
   * @format int32
   * @default 40
   */
  threshold?: number;
  /**
   * @format int32
   * @default 1
   */
  maxResultCount?: number;
}

export interface SearchInWatchlistByTemplateResponse {
  matchResults: SearchResult[];
}

export interface SearchInWatchlistRequest {
  image: ImageData;
  /** @default ["sample_watchlist_id"] */
  watchlistIds?: string[] | null;
  /**
   * @format int32
   * @default 40
   */
  threshold?: number;
  /**
   * @format int32
   * @default 1
   */
  maxResultCount?: number;
  faceDetectorConfig?: FaceDetectorConfig;
  /** @default "cpu" */
  faceDetectorResourceId?: string;
  /** @default "cpu" */
  templateGeneratorResourceId?: string;
  faceMaskConfidenceRequest?: FaceMaskConfidenceRequest;
  faceFeaturesConfig?: WatchlistSearchFaceFeaturesRequestConfig;
  /** @default ["none"] */
  spoofDetectorResourceIds?: string[];
  spoofCheckConfig?: WatchlistSpoofCheckConfig;
  /** @default "none" */
  faceValidationMode?: string | null;
}

export interface SearchInWatchlistResponse {
  matchResults: SearchResult[];
  spoofCheckResult: SearchByImageSpoofResult;
  /** @format double */
  cropLeftTopX: number;
  /** @format double */
  cropLeftTopY: number;
  /** @format double */
  cropRightTopX: number;
  /** @format double */
  cropRightTopY: number;
  /** @format double */
  cropLeftBottomX: number;
  /** @format double */
  cropLeftBottomY: number;
  /** @format double */
  cropRightBottomX: number;
  /** @format double */
  cropRightBottomY: number;
  /** @format int32 */
  quality: number;
  /** @format double */
  leftEyeX: number | null;
  /** @format double */
  leftEyeY: number | null;
  /** @format double */
  rightEyeX: number | null;
  /** @format double */
  rightEyeY: number | null;
  /** @format double */
  age: number;
  gender: GenderType;
  /** @format double */
  faceSize: number;
  /** @format double */
  faceMaskConfidence: number | null;
  /** @format double */
  noseTipConfidence: number | null;
  faceMaskStatus: FaceMaskStatus;
  /** @format double */
  sharpness: number | null;
  /** @format double */
  brightness: number | null;
  /** @format double */
  tintedGlasses: number | null;
  /** @format double */
  heavyFrame: number | null;
  /** @format double */
  glassStatus: number | null;
  /** @format double */
  pitchAngle: number | null;
  /** @format double */
  yawAngle: number | null;
  /** @format double */
  rollAngle: number | null;
  /** @format double */
  faceArea: number;
  /** @format int32 */
  templateQuality: number;
  /** @format int32 */
  faceOrder: number;
}

export interface SearchResult {
  /** @format int32 */
  score: number;
  watchlistMemberId: string | null;
  displayName: string | null;
  fullName: string | null;
  watchlistDisplayName: string;
  watchlistFullName: string;
  watchlistId: string | null;
  previewColor: string;
  labels: Label[];
}

export interface SpoofCheckConfig {
  /**
   * @format double
   * @default 90
   */
  distantLivenessScoreThreshold?: number;
  /**
   * @format double
   * @default 90
   */
  nearbyLivenessScoreThreshold?: number;
  /** @default "default" */
  distantLivenessConditions?: string | null;
  /** @default "default" */
  nearbyLivenessConditions?: string | null;
  /** @default false */
  keepEvaluatingConditionsAfterFirstFail?: boolean;
}

export interface SpoofCheckRequest {
  image: ImageData;
  faceDetectorConfig?: FaceSearchDetectorConfig;
  /** @default "cpu" */
  faceDetectorResourceId?: string;
  /** @default ["liveness_distant_cpu_remote"] */
  spoofDetectorResourceIds?: string[];
  spoofCheckConfig?: SpoofCheckConfig;
}

export interface SpoofCheckResponse {
  performed?: boolean;
  passed?: boolean;
  distantLivenessSpoofCheck?: LivenessSpoofCheck;
  nearbyLivenessSpoofCheck?: LivenessSpoofCheck;
}

export interface TotpSecretResponse {
  secret: string;
  /** @format int32 */
  digits: number;
  /** @format int32 */
  period: number;
  algorithm: string;
  watchlistMemberIdentifier: string;
  issuer: string;
}

export interface VerificationRequest {
  probeImage: FaceProbe;
  referenceImage: FaceProbe;
}

export interface VerificationResponse {
  /** @format double */
  confidence?: number;
  probeFaceDetails?: FaceAttributes;
  referenceFaceDetails?: FaceAttributes;
}

export interface VersionInfo {
  databaseVersion: string;
  /** @format date-time */
  databaseVersionCreationTime: string;
  /** @format date-time */
  databaseVersionUpdatedTime: string;
  assemblyVersion: string;
  /** @format date-time */
  assemblyLastModifiedTime: string;
  fullVersion: string;
}

export interface Watchlist {
  displayName: string;
  fullName: string;
  /** @format int32 */
  threshold: number;
  /** @format int32 */
  palmThreshold: number;
  previewColor: string;
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string | null;
}

export interface WatchlistCreateRequest {
  /**
   * @minLength 0
   * @maxLength 200
   */
  displayName: string;
  /**
   * @minLength 0
   * @maxLength 200
   */
  fullName: string;
  /**
   * @format int32
   * @min 0
   * @max 100
   */
  threshold?: number;
  /**
   * @format int32
   * @min 0
   * @max 100
   */
  palmThreshold?: number | null;
  previewColor?: string | null;
}

export interface WatchlistLivenessSpoofCheck {
  performed?: boolean;
  passed?: boolean;
  /** @format double */
  score?: number;
  notPerformedReasons?: FailReason[] | null;
}

export interface WatchlistMember {
  displayName: string | null;
  fullName: string | null;
  note: string | null;
  labels: Label[];
  totpEnabled: boolean;
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string | null;
}

export interface WatchlistMemberCreateRequest {
  /**
   * @minLength 0
   * @maxLength 200
   */
  displayName?: string | null;
  /**
   * @minLength 0
   * @maxLength 200
   */
  fullName?: string | null;
  note?: string | null;
  labels?: Label[] | null;
}

export interface WatchlistMemberPagedCollection {
  /** @format int32 */
  totalItemsCount: number | null;
  items: WatchlistMember[];
  /** @format int32 */
  pageSize: number;
  /** @format int32 */
  pageNumber: number;
  previousPage: string | null;
  nextPage: string | null;
}

export interface WatchlistMemberUpsertRequest {
  id: string;
  /**
   * @minLength 0
   * @maxLength 200
   */
  displayName?: string | null;
  /**
   * @minLength 0
   * @maxLength 200
   */
  fullName?: string | null;
  note?: string | null;
  labels?: Label[] | null;
}

export interface WatchlistMemberWithRelatedData {
  watchlists: Watchlist[];
  faces: Face[];
  palms?: Palm[] | null;
  displayName: string | null;
  fullName: string | null;
  note: string | null;
  labels: Label[];
  totpEnabled: boolean;
  id: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string | null;
}

export interface WatchlistMembersLinkRequest {
  watchlistId: string;
  /** @minItems 1 */
  watchlistMembersIds: string[];
}

export interface WatchlistPagedCollection {
  /** @format int32 */
  totalItemsCount: number | null;
  items: Watchlist[];
  /** @format int32 */
  pageSize: number;
  /** @format int32 */
  pageNumber: number;
  previousPage: string | null;
  nextPage: string | null;
}

export interface WatchlistSearchFaceFeaturesRequestConfig {
  /** @default true */
  age: boolean;
  /** @default true */
  gender: boolean;
  /** @default true */
  faceMask: boolean;
  /** @default true */
  noseTip: boolean;
  /** @default true */
  yawAngle: boolean;
  /** @default true */
  pitchAngle: boolean;
  /** @default true */
  rollAngle: boolean;
  /** @default true */
  sharpness?: boolean;
  /** @default true */
  brightness?: boolean;
  /** @default true */
  tintedGlasses?: boolean;
  /** @default true */
  heavyFrame?: boolean;
  /** @default true */
  glassStatus?: boolean;
}

export interface WatchlistSpoofCheckConfig {
  /**
   * @format double
   * @default 90
   */
  distantLivenessScoreThreshold?: number;
  /**
   * @format double
   * @default 90
   */
  nearbyLivenessScoreThreshold?: number;
  /** @default "default" */
  distantLivenessConditions?: string | null;
  /** @default "default" */
  nearbyLivenessConditions?: string | null;
  /** @default false */
  keepEvaluatingConditionsAfterFirstFail?: boolean;
}

export interface WatchlistUpsertRequest {
  id: string;
  /**
   * @minLength 0
   * @maxLength 200
   */
  displayName: string;
  /**
   * @minLength 0
   * @maxLength 200
   */
  fullName: string;
  /**
   * @format int32
   * @min 0
   * @max 100
   */
  threshold?: number;
  /**
   * @format int32
   * @min 0
   * @max 100
   */
  palmThreshold?: number | null;
  previewColor?: string | null;
}

export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, "body" | "bodyUsed">;

export interface FullRequestParams extends Omit<RequestInit, "body"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseFormat;
  /** request body */
  body?: unknown;
  /** base url */
  baseUrl?: string;
  /** request cancellation token */
  cancelToken?: CancelToken;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown> {
  baseUrl?: string;
  baseApiParams?: Omit<RequestParams, "baseUrl" | "cancelToken" | "signal">;
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<RequestParams | void> | RequestParams | void;
  customFetch?: typeof fetch;
}

export interface HttpResponse<D extends unknown, E extends unknown = unknown>
  extends Response {
  data: D;
  error: E;
}

type CancelToken = Symbol | string | number;

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public baseUrl: string = "";
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private abortControllers = new Map<CancelToken, AbortController>();
  private customFetch = (...fetchParams: Parameters<typeof fetch>) =>
    fetch(...fetchParams);

  private baseApiParams: RequestParams = {
    credentials: "same-origin",
    headers: {},
    redirect: "follow",
    referrerPolicy: "no-referrer",
  };

  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    Object.assign(this, apiConfig);
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected encodeQueryParam(key: string, value: any) {
    const encodedKey = encodeURIComponent(key);
    return `${encodedKey}=${encodeURIComponent(typeof value === "number" ? value : `${value}`)}`;
  }

  protected addQueryParam(query: QueryParamsType, key: string) {
    return this.encodeQueryParam(key, query[key]);
  }

  protected addArrayQueryParam(query: QueryParamsType, key: string) {
    const value = query[key];
    return value.map((v: any) => this.encodeQueryParam(key, v)).join("&");
  }

  protected toQueryString(rawQuery?: QueryParamsType): string {
    const query = rawQuery || {};
    const keys = Object.keys(query).filter(
      (key) => "undefined" !== typeof query[key],
    );
    return keys
      .map((key) =>
        Array.isArray(query[key])
          ? this.addArrayQueryParam(query, key)
          : this.addQueryParam(query, key),
      )
      .join("&");
  }

  protected addQueryParams(rawQuery?: QueryParamsType): string {
    const queryString = this.toQueryString(rawQuery);
    return queryString ? `?${queryString}` : "";
  }

  private contentFormatters: Record<ContentType, (input: any) => any> = {
    [ContentType.Json]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.JsonApi]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string")
        ? JSON.stringify(input)
        : input,
    [ContentType.Text]: (input: any) =>
      input !== null && typeof input !== "string"
        ? JSON.stringify(input)
        : input,
    [ContentType.FormData]: (input: any) => {
      if (input instanceof FormData) {
        return input;
      }

      return Object.keys(input || {}).reduce((formData, key) => {
        const property = input[key];
        formData.append(
          key,
          property instanceof Blob
            ? property
            : typeof property === "object" && property !== null
              ? JSON.stringify(property)
              : `${property}`,
        );
        return formData;
      }, new FormData());
    },
    [ContentType.UrlEncoded]: (input: any) => this.toQueryString(input),
  };

  protected mergeRequestParams(
    params1: RequestParams,
    params2?: RequestParams,
  ): RequestParams {
    return {
      ...this.baseApiParams,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...(this.baseApiParams.headers || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected createAbortSignal = (
    cancelToken: CancelToken,
  ): AbortSignal | undefined => {
    if (this.abortControllers.has(cancelToken)) {
      const abortController = this.abortControllers.get(cancelToken);
      if (abortController) {
        return abortController.signal;
      }
      return void 0;
    }

    const abortController = new AbortController();
    this.abortControllers.set(cancelToken, abortController);
    return abortController.signal;
  };

  public abortRequest = (cancelToken: CancelToken) => {
    const abortController = this.abortControllers.get(cancelToken);

    if (abortController) {
      abortController.abort();
      this.abortControllers.delete(cancelToken);
    }
  };

  public request = async <T = any, E = any>({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }: FullRequestParams): Promise<HttpResponse<T, E>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.baseApiParams.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const queryString = query && this.toQueryString(query);
    const payloadFormatter = this.contentFormatters[type || ContentType.Json];
    const responseFormat = format || requestParams.format;

    return this.customFetch(
      `${baseUrl || this.baseUrl || ""}${path}${queryString ? `?${queryString}` : ""}`,
      {
        ...requestParams,
        headers: {
          ...(requestParams.headers || {}),
          ...(type && type !== ContentType.FormData
            ? { "Content-Type": type }
            : {}),
        },
        signal:
          (cancelToken
            ? this.createAbortSignal(cancelToken)
            : requestParams.signal) || null,
        body:
          typeof body === "undefined" || body === null
            ? null
            : payloadFormatter(body),
      },
    ).then(async (response) => {
      const r = response as HttpResponse<T, E>;
      r.data = null as unknown as T;
      r.error = null as unknown as E;

      const data = !responseFormat
        ? r
        : await response[responseFormat]()
            .then((data) => {
              if (r.ok) {
                r.data = data;
              } else {
                r.error = data;
              }
              return r;
            })
            .catch((e) => {
              r.error = e;
              return r;
            });

      if (cancelToken) {
        this.abortControllers.delete(cancelToken);
      }

      if (!response.ok) throw data;
      return data;
    });
  };
}

/**
 * @title SmartFace REST API
 * @version v5_4.29.0.7536
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * @description Supported values for ```PedestrianDetectorResourceId``` are: none, sfe_object_cpu_remote, sfe_object_gpu_remote, sfe_object_any_remote Supported values for ```ObjectDetectorResourceId``` are: none, sfe_object_cpu_remote, sfe_object_gpu_remote, sfe_object_any_remote
     *
     * @tags Detection
     * @name V1DetectCreate
     * @summary Detects pedestrians and objects on the image
     * @request POST:/api/v1/Detect
     * @secure
     */
    v1DetectCreate: (data: DetectionRequest, params: RequestParams = {}) =>
      this.request<DetectionResponse, ProblemDetails>({
        path: `/api/v1/Detect`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Supported values for ```FaceDetectorResourceId``` are:<br /> cpu, gpu, any, accurate_cpu, accurate_gpu, accurate_any Supported values for ```SpoofDetectorResourceId``` are:<br /> liveness_distant_any_remote, liveness_distant_cpu_remote, liveness_distant_gpu_remote liveness_nearby_any_remote, liveness_nearby_cpu_remote, liveness_nearby_gpu_remote <br />```SpoofCheckConfig.KeepEvaluatingConditionsAfterFirstFail``` is used to evaluate all conditions supplied with ``` Nearby/Distant LivenessConditions ```. When ```true``` it can have slight performance impact, because all conditions are evaluated <br />
     *
     * @tags Face
     * @name V1FacesSpoofCheckCreate
     * @summary Checks liveness of one face on the given image.
     * @request POST:/api/v1/Faces/SpoofCheck
     * @secure
     */
    v1FacesSpoofCheckCreate: (
      data: SpoofCheckRequest,
      params: RequestParams = {},
    ) =>
      this.request<SpoofCheckResponse, ProblemDetails>({
        path: `/api/v1/Faces/SpoofCheck`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Supported values for ```FaceDetectorResourceId``` are:<br /> cpu, gpu, any, accurate_cpu, accurate_gpu, accurate_any Supported values for ```TemplateGeneratorResourceId``` are:<br /> cpu, gpu, any
     *
     * @tags Face
     * @name V1FacesVerifyCreate
     * @summary Calculates confidence that two faces on sent photos belong to the same person.
     * @request POST:/api/v1/Faces/Verify
     * @secure
     */
    v1FacesVerifyCreate: (
      data: VerificationRequest,
      params: RequestParams = {},
    ) =>
      this.request<VerificationResponse, ProblemDetails>({
        path: `/api/v1/Faces/Verify`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Two optional parameters can be specified that allow the image to be resize to given values. More specifically, minSize will resize the smaller edge to minSize, maxSize will resize the larger edge to maxSize.
     *
     * @tags Image
     * @name V1ImagesDetail
     * @summary Retrieves the image by its Id.
     * @request GET:/api/v1/Images/{id}
     * @secure
     */
    v1ImagesDetail: (
      id: string,
      query?: {
        /**
         * Minimum size of the smaller edge.
         * @format int32
         */
        minSize?: number;
        /**
         * Maximum size of the larger edge.
         * @format int32
         */
        maxSize?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<File, void>({
        path: `/api/v1/Images/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "blob",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Version
     * @name V1VersionList
     * @summary Retrieves the version information.
     * @request GET:/api/v1/Version
     * @secure
     */
    v1VersionList: (params: RequestParams = {}) =>
      this.request<VersionInfo, any>({
        path: `/api/v1/Version`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Page number, page size and sorting order can be specified. You can also show total items count.
     *
     * @tags Watchlist
     * @name V1WatchlistsList
     * @summary Retrieves the watchlists as a paged collection.
     * @request GET:/api/v1/Watchlists
     * @secure
     */
    v1WatchlistsList: (
      query?: {
        Ascending?: boolean;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageNumber?: number;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageSize?: number;
        ShowTotalCount?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<WatchlistPagedCollection, ProblemDetails>({
        path: `/api/v1/Watchlists`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description When setting ```PreviewColor```, hexadecimal format is necessary to use, e.g. ```#012abc``` or ```#01a```.
     *
     * @tags Watchlist
     * @name V1WatchlistsCreate
     * @summary Creates a new watchlist.
     * @request POST:/api/v1/Watchlists
     * @secure
     */
    v1WatchlistsCreate: (
      data: WatchlistCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<Watchlist, ProblemDetails>({
        path: `/api/v1/Watchlists`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description If the watchlist with specified Id does not exist, it creates it with the requested Id. If the watchlist with specified Id exists, it updates it.<br /> When setting ```PreviewColor```, hexadecimal format is necessary to use, e.g. ```#012abc``` or ```#01a```.
     *
     * @tags Watchlist
     * @name V1WatchlistsUpdate
     * @summary Upserts the watchlist.
     * @request PUT:/api/v1/Watchlists
     * @secure
     */
    v1WatchlistsUpdate: (
      data: WatchlistUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<Watchlist, ProblemDetails>({
        path: `/api/v1/Watchlists`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Watchlist
     * @name V1WatchlistsDetail
     * @summary Retrieves the watchlist by its id.
     * @request GET:/api/v1/Watchlists/{id}
     * @secure
     */
    v1WatchlistsDetail: (id: string, params: RequestParams = {}) =>
      this.request<Watchlist, ProblemDetails>({
        path: `/api/v1/Watchlists/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Watchlist
     * @name V1WatchlistsDelete
     * @summary Deletes a watchlist by its id.
     * @request DELETE:/api/v1/Watchlists/{id}
     * @secure
     */
    v1WatchlistsDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/Watchlists/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Page number, page size and sorting order can be specified. You can also show total items count.
     *
     * @tags Watchlist
     * @name V1WatchlistsWatchlistMembersList
     * @summary Retrieves the watchlist members belonging to a watchlist with specified watchlist id as a paged collection.
     * @request GET:/api/v1/Watchlists/{id}/WatchlistMembers
     * @secure
     */
    v1WatchlistsWatchlistMembersList: (
      id: string,
      query?: {
        Ascending?: boolean;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageNumber?: number;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageSize?: number;
        ShowTotalCount?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<WatchlistMemberPagedCollection, ProblemDetails>({
        path: `/api/v1/Watchlists/${id}/WatchlistMembers`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Supported values for ```FaceDetectorResourceId``` are:<br /> cpu, gpu, any, accurate_cpu, accurate_gpu, accurate_any Supported values for ```TemplateGeneratorResourceId``` are:<br /> cpu, gpu, any Supported values for ```SpoofDetectorResourceId``` are:<br /> none, liveness_distant_any_remote, liveness_distant_cpu_remote, liveness_distant_gpu_remote liveness_nearby_any_remote, liveness_nearby_cpu_remote, liveness_nearby_gpu_remote
     *
     * @tags Watchlist
     * @name V1WatchlistsSearchCreate
     * @summary Searches for matching watchlist members by provided image of face/s.
     * @request POST:/api/v1/Watchlists/Search
     * @secure
     */
    v1WatchlistsSearchCreate: (
      data: SearchInWatchlistRequest,
      params: RequestParams = {},
    ) =>
      this.request<SearchInWatchlistResponse[], ProblemDetails>({
        path: `/api/v1/Watchlists/Search`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Watchlist
     * @name V1WatchlistsSearchByTemplateCreate
     * @summary Searches for matching watchlist members by provided face template/s.
     * @request POST:/api/v1/Watchlists/SearchByTemplate
     * @secure
     */
    v1WatchlistsSearchByTemplateCreate: (
      data: SearchInWatchlistByTemplateRequest,
      params: RequestParams = {},
    ) =>
      this.request<SearchInWatchlistByTemplateResponse, ProblemDetails>({
        path: `/api/v1/Watchlists/SearchByTemplate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Supported values for ```PalmDetectorResourceId``` are:<br /> cpu
     *
     * @tags Watchlist
     * @name V1WatchlistsSearchByPalmCreate
     * @summary Searches for matching watchlist members by provided image of palm/s.
     * @request POST:/api/v1/Watchlists/SearchByPalm
     * @secure
     */
    v1WatchlistsSearchByPalmCreate: (
      data: SearchByPalmInWatchlistRequest,
      params: RequestParams = {},
    ) =>
      this.request<SearchByPalmInWatchlistResponse[], ProblemDetails>({
        path: `/api/v1/Watchlists/SearchByPalm`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Watchlist
     * @name V1WatchlistsSearchByPalmTemplateCreate
     * @summary Searches for matching watchlist members by provided palm template/s.
     * @request POST:/api/v1/Watchlists/SearchByPalmTemplate
     * @secure
     */
    v1WatchlistsSearchByPalmTemplateCreate: (
      data: SearchByPalmInWatchlistByTemplateRequest,
      params: RequestParams = {},
    ) =>
      this.request<SearchByPalmInWatchlistByTemplateResponse, ProblemDetails>({
        path: `/api/v1/Watchlists/SearchByPalmTemplate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Page number, page size and sorting order can be specified. You can also show total items count.
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersList
     * @summary Retrieves the watchlist members as a paged collection.
     * @request GET:/api/v1/WatchlistMembers
     * @secure
     */
    v1WatchlistMembersList: (
      query?: {
        Ascending?: boolean;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageNumber?: number;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageSize?: number;
        ShowTotalCount?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<WatchlistMemberPagedCollection, ProblemDetails>({
        path: `/api/v1/WatchlistMembers`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersCreate
     * @summary Creates a new watchlist member.
     * @request POST:/api/v1/WatchlistMembers
     * @secure
     */
    v1WatchlistMembersCreate: (
      data: WatchlistMemberCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<WatchlistMember, ProblemDetails>({
        path: `/api/v1/WatchlistMembers`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description If the watchlist member with specified Id does not exist, it creates it with the requested Id. If the watchlist member with specified Id exists, it updates it.
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersUpdate
     * @summary Upserts the watchlist member.
     * @request PUT:/api/v1/WatchlistMembers
     * @secure
     */
    v1WatchlistMembersUpdate: (
      data: WatchlistMemberUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<WatchlistMember, ProblemDetails>({
        path: `/api/v1/WatchlistMembers`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersDetail
     * @summary Retrieves the watchlist member by its id.
     * @request GET:/api/v1/WatchlistMembers/{id}
     * @secure
     */
    v1WatchlistMembersDetail: (id: string, params: RequestParams = {}) =>
      this.request<WatchlistMember, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersDelete
     * @summary Deletes a watchlist member by its id.
     * @request DELETE:/api/v1/WatchlistMembers/{id}
     * @secure
     */
    v1WatchlistMembersDelete: (id: string, params: RequestParams = {}) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Page number, page size and sorting order can be specified. You can also show total items count.
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersFacesList
     * @summary Retrieves faces for given watchlist member id as a paged collection.
     * @request GET:/api/v1/WatchlistMembers/{id}/Faces
     * @secure
     */
    v1WatchlistMembersFacesList: (
      id: string,
      query?: {
        Ascending?: boolean;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageNumber?: number;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageSize?: number;
        ShowTotalCount?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<FacePagedCollection, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/Faces`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Page number, page size and sorting order can be specified. You can also show total items count.
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersPalmsList
     * @summary Retrieves palms for given watchlist member id as a paged collection.
     * @request GET:/api/v1/WatchlistMembers/{id}/Palms
     * @secure
     */
    v1WatchlistMembersPalmsList: (
      id: string,
      query?: {
        Ascending?: boolean;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageNumber?: number;
        /**
         * @format int32
         * @min 1
         * @max 2147483647
         */
        PageSize?: number;
        ShowTotalCount?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<PalmPagedCollection, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/Palms`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersLinkToWatchlistCreate
     * @summary Links specified watchlist members to a given watchlist.
     * @request POST:/api/v1/WatchlistMembers/LinkToWatchlist
     * @secure
     */
    v1WatchlistMembersLinkToWatchlistCreate: (
      data: WatchlistMembersLinkRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/LinkToWatchlist`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersUnlinkFromWatchlistCreate
     * @summary Unlinks specified watchlist members for a given watchlist.
     * @request POST:/api/v1/WatchlistMembers/UnlinkFromWatchlist
     * @secure
     */
    v1WatchlistMembersUnlinkFromWatchlistCreate: (
      data: WatchlistMembersLinkRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/UnlinkFromWatchlist`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Supported values for ```FaceDetectorResourceId``` are:<br /> cpu, gpu, any, accurate_cpu, accurate_gpu, accurate_any Supported values for ```TemplateGeneratorResourceId``` are:<br /> cpu, gpu, any Supported values for ```PalmDetectorResourceId``` are:<br /> cpu
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersRegisterCreate
     * @summary Registers a watchlist member.
     * @request POST:/api/v1/WatchlistMembers/Register
     * @secure
     */
    v1WatchlistMembersRegisterCreate: (
      data: RegisterWatchlistMemberRequest,
      params: RequestParams = {},
    ) =>
      this.request<WatchlistMemberWithRelatedData, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/Register`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersAddFaceFromSystemCreate
     * @summary Adds a specified face to a given watchlist member.
     * @request POST:/api/v1/WatchlistMembers/{id}/AddFaceFromSystem
     * @secure
     */
    v1WatchlistMembersAddFaceFromSystemCreate: (
      id: string,
      data: FaceWatchlistMemberLinkingRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/AddFaceFromSystem`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Supported values for ```FaceDetectorResourceId``` are:<br /> cpu, gpu, any, accurate_cpu, accurate_gpu, accurate_any Supported values for ```TemplateGeneratorResourceId``` are:<br /> cpu, gpu, any
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersAddNewFaceCreate
     * @summary Adds a specified face to a given watchlist member.
     * @request POST:/api/v1/WatchlistMembers/{id}/AddNewFace
     * @secure
     */
    v1WatchlistMembersAddNewFaceCreate: (
      id: string,
      data: AddNewFaceRequest,
      params: RequestParams = {},
    ) =>
      this.request<Face, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/AddNewFace`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Supported values for ```PalmDetectorResourceId``` are:<br /> cpu
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersAddNewPalmCreate
     * @summary Adds a specified palm to a given watchlist member.
     * @request POST:/api/v1/WatchlistMembers/{id}/AddNewPalm
     * @secure
     */
    v1WatchlistMembersAddNewPalmCreate: (
      id: string,
      data: AddNewPalmRequest,
      params: RequestParams = {},
    ) =>
      this.request<Palm, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/AddNewPalm`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersAddPalmFromSystemCreate
     * @summary Adds a specified palm to a given watchlist member.
     * @request POST:/api/v1/WatchlistMembers/{id}/AddPalmFromSystem
     * @secure
     */
    v1WatchlistMembersAddPalmFromSystemCreate: (
      id: string,
      data: PalmWatchlistMemberLinkingRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/AddPalmFromSystem`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersRemoveFaceCreate
     * @summary Removes a face from a watchlist member.
     * @request POST:/api/v1/WatchlistMembers/{id}/RemoveFace
     * @secure
     */
    v1WatchlistMembersRemoveFaceCreate: (
      id: string,
      data: FaceWatchlistMemberRemoveRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/RemoveFace`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersRemovePalmCreate
     * @summary Removes a palm from a watchlist member.
     * @request POST:/api/v1/WatchlistMembers/{id}/RemovePalm
     * @secure
     */
    v1WatchlistMembersRemovePalmCreate: (
      id: string,
      data: PalmWatchlistMemberRemoveRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/RemovePalm`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags WatchlistMember
     * @name V1WatchlistMembersTotpCreateAndStoreTotpSecretCreate
     * @summary Creates a new TOTP secret for the watchlist member.
     * @request POST:/api/v1/WatchlistMembers/{id}/Totp/CreateAndStoreTotpSecret
     * @secure
     */
    v1WatchlistMembersTotpCreateAndStoreTotpSecretCreate: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<TotpSecretResponse, ProblemDetails>({
        path: `/api/v1/WatchlistMembers/${id}/Totp/CreateAndStoreTotpSecret`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),
  };
}
