"use client";

import React, { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

export default function YillikIzinForm() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedIzinTuru, setSelectedIzinTuru] = useState<string | undefined>(undefined);

  // Tarih butonunda gösterilecek tarih formatı
  const formattedDate = date
    ? date.toLocaleDateString("tr-TR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      })
    : "İzin tarihi seçiniz";

  return (
    <div className="h-screen w-full flex items-center justify-center overflow-hidden">
      <Card className="w-full max-w-3xl shadow-xl border rounded-2xl bg-white px-6 py-8">
        <CardHeader className="pb-2">
          <CardTitle className="text-3xl font-semibold">Yıllık İzin Talebi</CardTitle>
          <CardDescription className="text-gray-700 text-lg">
            Lütfen yıllık izin talep formunu eksiksiz doldurunuz.
          </CardDescription>
          <CardAction>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="link" className="text-sm mt-1">
                  Yardım
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-64">
                <p className="text-sm text-gray-600">
                  İzin talebinizle ilgili sorularınız varsa buradan destek alabilirsiniz.
                </p>
              </PopoverContent>
            </Popover>
          </CardAction>
        </CardHeader>

        <CardContent>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <Label htmlFor="fullname" className="mb-1 font-medium">
                Ad Soyad
              </Label>
              <Input id="fullname" type="text" placeholder="Adınız Soyadınız" required />
            </div>

            <div className="flex flex-col">
              <Label htmlFor="email" className="mb-1 font-medium">
                Email
              </Label>
              <Input id="email" type="email" placeholder="email@ornek.com" required />
            </div>

            <div className="flex flex-col md:col-span-1">
              <Label htmlFor="izinTuru" className="mb-1 font-medium">
                İzin Türü
              </Label>
              <Select onValueChange={setSelectedIzinTuru} value={selectedIzinTuru}>
                <SelectTrigger id="izinTuru" className="w-full">
                  <SelectValue placeholder="İzin türü seçiniz" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>İzinler</SelectLabel>
                    <SelectItem value="yillik">Yıllık İzin</SelectItem>
                    <SelectItem value="hastalik">Hastalık İzni</SelectItem>
                    <SelectItem value="mazeret">Mazeret İzni</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Burada takvim popover ile açılır-kapanır olacak */}
            <div className="flex flex-col md:col-span-1">
              <Label htmlFor="izinTarihi" className="mb-1 font-medium">
                İzin Tarihi
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full text-left"
                    aria-haspopup="dialog"
                  >
                    {formattedDate}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border shadow-sm"
                    captionLayout="dropdown"
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex flex-col md:col-span-2">
              <Label htmlFor="izinNedeni" className="mb-1 font-medium">
                İzin Nedeni
              </Label>
              <Textarea
                id="izinNedeni"
                placeholder="İzin talebinizin nedenini yazınız"
                rows={4}
                required
              />
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex justify-end gap-4 pt-4">
          <Button variant="outline">İptal</Button>
          <Button type="submit" variant="default">
            İzin Talebini Gönder
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
