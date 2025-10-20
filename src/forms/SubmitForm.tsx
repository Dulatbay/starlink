import React, { useMemo, useState } from "react";
import {useForm, Controller} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import InputMask from "@mona-health/react-input-mask";
import {CustomButton} from "../ui/CustomButton.tsx";
import {createSubmitSchema, type SubmitValues} from "../schemas/submit.ts";
import { useTranslation } from "react-i18next";
import { sendContactViaWeb3Forms } from "../services/email.ts";

export default function SubmitForm() {
    const { t, i18n } = useTranslation();

    const schema = useMemo(() => createSubmitSchema({
        nameMin: t('form.errors.nameMin'),
        nameMax: t('form.errors.nameMax'),
        phoneFormat: t('form.errors.phoneFormat'),
        commentMax: t('form.errors.commentMax'),
    }), [t, i18n.language]);

    const {
        register,
        control,
        handleSubmit,
        formState: {errors, isSubmitting, isValid},
        reset,
    } = useForm<SubmitValues>({
        resolver: zodResolver(schema),
        mode: "onChange",
        defaultValues: {
            name: "",
            phone: "",
            comment: "",
        },
    });

    const [notice, setNotice] = useState<{type: 'success' | 'error'; message: string} | null>(null);

    const onSubmit = async (data: SubmitValues) => {
        setNotice(null);
        const lang = i18n.language;
        const page = `${window.location.pathname}${window.location.hash || ''}`;
        const res = await sendContactViaWeb3Forms({
            name: data.name,
            phone: data.phone,
            comment: data.comment || "",
            lang,
            page,
        });
        if (res.ok) {
            reset();
            setNotice({
                type: 'success',
                message: lang.startsWith('kk') ? 'Өтініш жіберілді. Рақмет!' : 'Заявка отправлена. Спасибо!'
            });
        } else {
            const base = lang.startsWith('kk') ? 'Жіберу сәтсіз. Кейінірек қайталап көріңіз.' : 'Не удалось отправить. Попробуйте позже.';
            setNotice({ type: 'error', message: `${base} ${res.error ? `(${res.error})` : ''}`.trim() });
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-[640px] flex flex-col gap-4 sm:gap-6 md:gap-8 p-4 sm:p-6 md:p-8 lg:p-10 bg-[#FFFFFF] rounded-2xl shadow-[0_26px_40px_0_rgba(188,202,255,0.13)]"
        >
            {notice && (
                <div className={`rounded-md px-3 py-2 text-sm ${notice.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                    {notice.message}
                </div>
            )}

            <div className="flex flex-col gap-3 sm:gap-4 md:gap-6">
                <div className="flex flex-col gap-1.5">
                    <label className="block font-medium leading-5 sm:leading-6 text-sm sm:text-base md:text-lg text-[#333F51]">{t('form.name')}</label>
                    <input
                        {...register("name")}
                        placeholder={t('form.namePlaceholder')}
                        className="w-full py-2 sm:py-2.5 px-3 sm:px-3.5 border border-[#D5DAE1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113CB9] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] text-sm sm:text-base"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-xs sm:text-sm">{errors.name.message as string}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="block font-medium leading-5 sm:leading-6 text-sm sm:text-base md:text-lg text-[#333F51]">
                        {t('form.phone')}
                    </label>
                    <Controller
                        name="phone"
                        control={control}
                        render={({field}) => (
                            <InputMask
                                mask="+7 (999) 999-99-99"
                                placeholder={t('form.phonePlaceholder')}
                                value={field.value || ""}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => field.onChange(e.target.value)}
                                className="w-full py-2 sm:py-2.5 px-3 sm:px-3.5 border border-[#D5DAE1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113CB9] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] text-sm sm:text-base"
                            />
                        )}
                    />
                    {errors.phone && (
                        <p className="text-red-500 text-xs sm:text-sm">{errors.phone.message as string}</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="block font-medium leading-5 sm:leading-6 text-sm sm:text-base md:text-lg text-[#333F51]">
                        {t('form.comment')}
                    </label>
                    <textarea
                        {...register("comment")}
                        placeholder={t('form.commentPlaceholder')}
                        className="w-full py-2 sm:py-2.5 px-3 sm:px-3.5 border border-[#D5DAE1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#113CB9] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] text-sm sm:text-base resize-none"
                        rows={3}
                    />
                    {errors.comment && (
                        <p className="text-red-500 text-xs sm:text-sm">{errors.comment.message as string}</p>
                    )}
                </div>
            </div>

            <CustomButton
                type="submit"
                variant="submit"
                disabled={isSubmitting || !isValid}
                className="w-full rounded-lg"
            >
                {isSubmitting ? t('form.submitting') : t('cta.submit')}
            </CustomButton>
        </form>
    );
}