"use client";

import { memo, useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlignLeft,
  Bookmark,
  Calendar,
  Clock,
  Coins,
  Edit,
  Flag,
  Info,
  List,
  Loader2,
  LogIn,
  Plus,
  Repeat,
  Save,
  Target,
} from "lucide-react";

import Form from "../../form/Form";
import Label from "../../form/Label";
import Input from "../../form/input/InputField";
import {
  MissionRequest,
  MissionResponse,
} from "@/src/lib/dtos/app-mobile-config-dto";
import {
  createMission,
  deleteMission,
  getActiveMissions,
  updateMission,
} from "@/src/lib/services/server/app-mobile-config-service";
import { toast } from "sonner";
import Select from "../../form/Select";
import { MissionsTable } from "./MissionsTable";
import { Col } from "../../atoms/Col";
import { Button } from "@/components/ui/button";
import DatePicker from "../../form/date-picker";
import TextArea from "../../form/input/TextArea";
import Span from "../../atoms/Span";
import ContainerIcons from "../../atoms/ContainerIcon";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { DatePickerWithPresets } from "@/components/ui/date-preset";
import { PlaceHolderEmpytList } from "../../place-holder/EmptyNovels";
interface MissionsClientProps {
  initialMissions: MissionResponse[];
  token: string;
}
const defaultValue: MissionRequest = {
  mission_name: "",
  mission_type: "daily",
  coin_reward: 0,
  description: "",
  duration: null,
  is_active: true,
  end_date: null,
};
export default function MissionsClient({
  initialMissions,
  token,
}: MissionsClientProps) {
  const [missions, setMissions] = useState(initialMissions);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [editingMission, setEditingMission] = useState<MissionResponse | null>(
    null
  );
  const [formData, setFormData] = useState<MissionRequest>(defaultValue);

  const handleCreateOrUpdateMission = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (JSON.stringify(formData) === JSON.stringify(defaultValue)) {
        toast.error("Cannot givent an empty params");
        return;
      }
      setIsPending(true);
      try {
        let response;
        if (editingMission) {
          response = await updateMission(
            editingMission.mission_id,
            formData,
            token
          );
        } else {
          response = await createMission(formData, token);
        }

        if (response.status_code !== 201) {
          const errorMessage = response.payload?.errors
            ? response.payload.errors
                .map((d) => `${d.field}: ${d.message}`)
                .join(", ")
            : response.message || "An error occurred";
          toast.error(response.message || "Operation failed", {
            description: errorMessage,
          });
        } else {
          setMissions((prevMissions) => {
            if (editingMission) {
              return prevMissions.map((mission) =>
                mission.mission_id === editingMission.mission_id
                  ? (response.payload.data as MissionResponse)
                  : mission
              );
            } else {
              return [
                ...prevMissions,
                response.payload.data as MissionResponse,
              ];
            }
          });

          setFormData({
            mission_name: "",
            mission_type: "daily",
            coin_reward: 0,
            description: "",
            duration: null,
            is_active: true,
            end_date: null,
          });
          setEditingMission(null);
          setOpenCreateDialog(false);
          setOpenEditDialog(false);
          toast.success(
            editingMission
              ? "Mission updated successfully"
              : "Mission created successfully"
          );
        }
      } catch (error) {
        console.error("ERROR", error);
        toast.error(
          editingMission
            ? "Failed to update mission"
            : "Failed to create mission"
        );
      } finally {
        setIsPending(false);
      }
    },
    [editingMission, formData, token]
  );

  const handleDeleteMission = useCallback(async () => {
    if (!editingMission) return;

    setIsPending(true);
    try {
      const response = await deleteMission(editingMission.mission_id, token);
      if (response.payload?.errors) {
        toast.error(response.message);
      } else {
        setMissions(
          missions.filter((m) => m.mission_id !== editingMission.mission_id)
        );
        toast.success("Mission deleted successfully");
      }
    } catch (error) {
      toast.error("Failed to delete mission");
    } finally {
      setIsPending(false);
    }
  }, [editingMission, missions, token]);

  const onMissionClicked = useCallback(
    (type: "delete" | "update", mission: MissionResponse) => {
      // console.log("Mission from Params", mission);
      if (type === "delete") {
        setEditingMission(mission);
        setOpenDeleteDialog(true);
      } else if (type === "update") {
        setEditingMission(mission);
        setFormData({
          mission_name: mission.mission_name || "",
          mission_type: mission.mission_type || "daily",
          coin_reward: mission.coin_reward || 0,
          description: mission.description || "",
          duration: mission.duration || null,
          is_active: mission.is_active ?? true,
          end_date: mission.end_date || null,
        });
        setOpenEditDialog(true);
      } else {
        toast.error("Invalid mission type");
      }
    },
    [setEditingMission, setOpenDeleteDialog, setOpenEditDialog]
  );

  const onCloseDialog = useCallback(() => {
    if (!isPending) {
      setFormData({
        mission_name: "",
        mission_type: "daily",
        coin_reward: 0,
        description: "",
        duration: null,
        is_active: true,
        end_date: null,
      });
      setEditingMission(null);
    }
    setOpenCreateDialog(false);
    setOpenEditDialog(false);
  }, [isPending]);
  return (
    <div className="space-y-6 mt-6">
      <HeaderComponent>
        {/* Button to open create dialog */}
        <Button
          variant="default"
          className="gap-2"
          onClick={() => setOpenCreateDialog(true)}
        >
          <Plus className="h-4 w-4" />
          Create Mission
        </Button>

        {/* Sheet for Create Mission */}
        <Sheet open={openCreateDialog} onOpenChange={onCloseDialog}>
          <SheetContent
            side="right"
            className="w-full sm:w-[540px] z-9999 max-h-full overflow-scroll"
          >
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <ContainerIcons variant="green">
                  <Plus className="h-5 w-5" />
                </ContainerIcons>
                Create Mission
              </SheetTitle>
              <SheetDescription>
                Create a new mission for the Fiksi+ mobile application.
              </SheetDescription>
            </SheetHeader>

            <form
              className="flex-1 flex-col space-y-6 w-full mt-4"
              onSubmit={handleCreateOrUpdateMission}
            >
              <div className="space-y-4">
                {/* Mission Name */}
                <Col>
                  <Label htmlFor="mission_name">Mission Name</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Bookmark className="h-4 w-4" />
                    </ContainerIcons>
                    <Input
                      id="mission_name"
                      name="mission_name"
                      value={formData.mission_name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mission_name: e.target.value,
                        })
                      }
                      disabled={isPending}
                      placeholder="Enter mission name"
                    />
                  </div>
                </Col>

                {/* Mission Type */}
                <Col>
                  <Label htmlFor="mission_type">Mission Type</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <List className="h-4 w-4" />
                    </ContainerIcons>
                    <Select
                      options={[
                        { label: "Daily", value: "daily" },
                        { label: "One Time", value: "one_time" },
                        { label: "Event", value: "event" },
                        { label: "Daily Login", value: "daily_login" },
                      ]}
                      onChange={(value) =>
                        setFormData({
                          ...formData,
                          mission_type: value as
                            | "daily"
                            | "one_time"
                            | "event"
                            | "daily_login",
                          end_date:
                            value !== "event" ? null : formData.end_date,
                        })
                      }
                      defaultValue={formData.mission_type}
                      disabled={isPending}
                    />
                  </div>
                </Col>

                {/* Coin Reward */}
                <Col>
                  <Label htmlFor="coin_reward">Coin Reward</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Coins className="h-4 w-4" />
                    </ContainerIcons>
                    <Input
                      id="coin_reward"
                      name="coin_reward"
                      type="number"
                      value={formData.coin_reward}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          coin_reward:
                            e.target.value === ""
                              ? 0
                              : parseInt(e.target.value),
                        })
                      }
                      disabled={isPending}
                      placeholder="Enter coin amount"
                    />
                  </div>
                </Col>

                {/* Description */}
                <Col>
                  <Label htmlFor="description">Description</Label>
                  <div className="flex gap-2">
                    <ContainerIcons variant="gray">
                      <AlignLeft className="h-4 w-4" />
                    </ContainerIcons>
                    <TextArea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e,
                        })
                      }
                      disabled={isPending}
                      placeholder="Enter mission description"
                      className="flex-1"
                    />
                  </div>
                </Col>

                {/* Duration */}
                <Col>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Clock className="h-4 w-4" />
                    </ContainerIcons>
                    <Input
                      id="duration"
                      name="duration"
                      type="number"
                      value={formData.duration ?? ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          duration: e.target.value
                            ? parseInt(e.target.value)
                            : null,
                        })
                      }
                      disabled={
                        isPending || formData.mission_type === "daily_login"
                      }
                      placeholder={
                        formData.mission_type === "daily_login"
                          ? "Not required"
                          : "Enter duration"
                      }
                      className="flex-1"
                    />
                  </div>
                  {formData.mission_type === "daily_login" && (
                    <Span level={3}>
                      <Info className="h-3 w-3" />
                      Duration is not required for daily login missions
                    </Span>
                  )}
                </Col>

                {/* End Date */}
                <Col>
                  <Label htmlFor="end_date">End Date</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Calendar className="h-4 w-4" />
                    </ContainerIcons>
                    <DatePicker
                      id="end_date"
                      name="end_date"
                      mode="single"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          end_date: e[0]?.toISOString() || null,
                        })
                      }
                      disabled={formData.mission_type !== "event" || isPending}
                      placeholder={
                        formData.mission_type !== "event"
                          ? "Not required"
                          : "Select end date"
                      }
                    />
                    {/* <DatePickerWithPresets
                      onDateChange={(date) => {
                        setFormData({
                          ...formData,
                          end_date: date.toISOString(),
                        });
                      }}
                    /> */}
                  </div>
                  {formData.mission_type !== "event" && (
                    <Span level={3}>
                      <Info className="h-3 w-3" />
                      End date is only required for event missions
                    </Span>
                  )}
                </Col>
              </div>

              <SheetFooter className="mt-6">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="gap-2 w-full sm:w-auto"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  {isPending ? "Creating..." : "Create Mission"}
                </Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>

        {/* Sheet for Edit Mission */}
        <Sheet open={openEditDialog} onOpenChange={onCloseDialog}>
          <SheetContent
            side="right"
            className="w-full sm:w-[540px] z-9999 max-h-full overflow-scroll"
          >
            <SheetHeader>
              <SheetTitle className="flex items-center gap-2">
                <ContainerIcons variant="blue">
                  <Edit className="h-5 w-5" />
                </ContainerIcons>
                Update Mission
              </SheetTitle>
              <SheetDescription>
                Update the mission details. Ensure all required fields are
                valid.
              </SheetDescription>
            </SheetHeader>

            <form
              className="flex-1 flex-col space-y-6 w-full mt-4"
              onSubmit={handleCreateOrUpdateMission}
            >
              <div className="space-y-4">
                {/* Mission Name */}
                <Col>
                  <Label htmlFor="mission_name">Mission Name</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Bookmark className="h-4 w-4" />
                    </ContainerIcons>
                    <Input
                      id="mission_name"
                      name="mission_name"
                      value={formData.mission_name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mission_name: e.target.value,
                        })
                      }
                      disabled={isPending}
                      placeholder="Enter mission name"
                    />
                  </div>
                </Col>

                {/* Mission Type */}
                <Col>
                  <Label htmlFor="mission_type">Mission Type</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <List className="h-4 w-4" />
                    </ContainerIcons>
                    <Select
                      options={[
                        { label: "Daily", value: "daily" },
                        { label: "One Time", value: "one_time" },
                        { label: "Event", value: "event" },
                        { label: "Daily Login", value: "daily_login" },
                      ]}
                      onChange={(value) =>
                        setFormData({
                          ...formData,
                          mission_type: value as
                            | "daily"
                            | "one_time"
                            | "event"
                            | "daily_login",
                          end_date:
                            value !== "event" ? null : formData.end_date,
                        })
                      }
                      defaultValue={formData.mission_type}
                      disabled={isPending}
                    />
                  </div>
                </Col>

                {/* Coin Reward */}
                <Col>
                  <Label htmlFor="coin_reward">Coin Reward</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Coins className="h-4 w-4" />
                    </ContainerIcons>
                    <Input
                      id="coin_reward"
                      name="coin_reward"
                      type="number"
                      value={formData.coin_reward}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          coin_reward:
                            e.target.value === ""
                              ? 0
                              : parseInt(e.target.value),
                        })
                      }
                      disabled={isPending}
                      placeholder="Enter coin amount"
                    />
                  </div>
                </Col>

                {/* Description */}
                <Col>
                  <Label htmlFor="description">Description</Label>
                  <div className="flex gap-2">
                    <ContainerIcons variant="gray">
                      <AlignLeft className="h-4 w-4" />
                    </ContainerIcons>
                    <TextArea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e,
                        })
                      }
                      disabled={isPending}
                      placeholder="Enter mission description"
                      className="flex-1"
                    />
                  </div>
                </Col>

                {/* Duration */}
                <Col>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Clock className="h-4 w-4" />
                    </ContainerIcons>
                    <Input
                      id="duration"
                      name="duration"
                      type="number"
                      value={formData.duration ?? ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          duration: e.target.value
                            ? parseInt(e.target.value)
                            : null,
                        })
                      }
                      disabled={
                        isPending || formData.mission_type === "daily_login"
                      }
                      placeholder={
                        formData.mission_type === "daily_login"
                          ? "Not required"
                          : "Enter duration"
                      }
                      className="flex-1"
                    />
                  </div>
                  {formData.mission_type === "daily_login" && (
                    <Span level={3}>
                      <Info className="h-3 w-3" />
                      Duration is not required for daily login missions
                    </Span>
                  )}
                </Col>

                {/* End Date */}
                <Col>
                  <Label htmlFor="end_date">End Date</Label>
                  <div className="flex gap-2 items-center">
                    <ContainerIcons variant="gray">
                      <Calendar className="h-4 w-4" />
                    </ContainerIcons>
                    {/* <DatePickerWithPresets
                      onDateChange={(date) => {
                        setFormData({
                          ...formData,
                          end_date: date.toISOString(),
                        });
                      }}
                    /> */}
                    <DatePicker
                      id="end_date"
                      name="end_date"
                      mode="single"
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          end_date: e[0]?.toISOString() || null,
                        })
                      }
                      placeholder={
                        formData.mission_type !== "event"
                          ? "Not required"
                          : "Select end date"
                      }
                    />
                  </div>
                  {formData.mission_type !== "event" && (
                    <Span level={3}>
                      <Info className="h-3 w-3" />
                      End date is only required for event missions
                    </Span>
                  )}
                </Col>
              </div>

              <SheetFooter className="mt-6">
                <Button
                  type="submit"
                  disabled={isPending}
                  className="gap-2 w-full sm:w-auto"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  {isPending ? "Updating..." : "Update Mission"}
                </Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>
      </HeaderComponent>

      <DisplayedMissions missions={missions} onClick={onMissionClicked} />
      <AlertDialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              mission and remove it from all users who have claimed it.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteMission}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
const HeaderComponent = ({ children }: { children: React.ReactNode }) => (
  <div className="flex flex-col space-y-2">
    <div className="flex justify-between items-center">
      <div className="flex flex-row  items-center  justify-between  space-y-0.5">
        <div className="items-start text-start space-y-2">
          <h2 className="text-2xl font-bold tracking-tight">Mission Rules</h2>
          <p className="text-muted-foreground">
            Manage Application Rewarded Missions
          </p>
        </div>
      </div>
      {children}
    </div>
    <Separator />
  </div>
);
const DisplayedMissions = memo(
  ({
    missions,
    onClick,
  }: {
    onClick: (type: "update" | "delete", id: MissionResponse) => void;
    missions: MissionResponse[];
  }) => (
    <>
      {missions.length > 0 ? (
        <div className="border rounded-lg bg-white dark:bg-gray-800">
          <MissionsTable data={missions} onClick={onClick} />
        </div>
      ) : (
        <div className="flex-1 items-center justify-center">
          <PlaceHolderEmpytList
            title="No missions Applied found"
            description="Create a new mission for Mobile Configuration"
            variant="minimal"
          />
        </div>
      )}
    </>
  )
);
DisplayedMissions.displayName = "DisplayedMissions";
