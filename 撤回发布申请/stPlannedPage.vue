<template>
  <div class="st-container" data-mark-41732064>
    <div class="position" data-mark-78989928>
      <public-header
        process="营销框架定义及细分市场营销规划"
        child="营销标杆项目规划"
        data-mark-56939411
      ></public-header>

      <div class="content" data-mark-43949353>
        <!-- ==================== 顶部信息 ==================== -->
        <div
          style="
            display: flex;
            align-items: center;
            border-bottom: 1px solid rgb(230, 230, 230);
            padding: 0px 18px;
            height: 71px;
          "
          data-mark-39591826
        >
          <div
            style="display: none; cursor: pointer; align-items: center"
            @click="backTo"
            data-mark-14944197
          >
            <el-icon
              :size="16"
              style="margin-right: 8px"
              data-mark-64593236
            >
              <ArrowLeftBold data-mark-10296308 />
            </el-icon>

            <span
              style="margin-right: 8px"
              data-mark-27223065
            >
              {{ $t('config.Return to') }}
            </span>
          </div>

          <div
            style="
              width: 1px;
              height: 16px;
              background: rgb(220, 223, 230);
              margin-right: 8px;
              display: none;
            "
            data-mark-67640201
          ></div>

          <span
            style="
              margin-right: 16px;
              font-size: 18px;
              font-weight: 700;
            "
            data-mark-14291507
          >
            {{
              detailData &&
              (locale === 'en-US'
                ? detailData.nameEn
                : detailData.nameCn)
            }}
          </span>

          <div
            v-if="statusShow"
            class="publishedStatus"
            :class="
              published == 1
                ? 'published1'
                : published == 2
                  ? 'published2'
                  : 'published0'
            "
            data-mark-30785673
          >
            {{
              published == 1
                ? $t('config.published')
                : published == 2
                  ? $t('config.published2')
                  : $t('config.published0')
            }}
          </div>

          <!--
          <div
            v-if="published==1"
            style="
              padding: 4px 8px;
              background: rgba(44, 167, 75, 0.1);
              border: 1px solid rgba(44, 167, 75, 0.2);
              color: rgb(44, 167, 75);
              border-radius: 2px;
            "
          >
            {{$t('config.published')}}
          </div>

          <div
            v-else
            style="
              padding: 4px 8px;
              background: rgba(78, 119, 255, 0.1);
              border: 1px solid rgba(78, 119, 255, 0.2);
              color: rgb(78, 119, 255);
              border-radius: 2px;
            "
          >
            {{published==2?$t('config.published2'):$t('config.published0')}}
          </div>
          -->
        </div>

        <div
          style="padding: 8px 18px 24px 18px"
          data-mark-58208916
        >
          <!-- ==================== 对象定义 ==================== -->
          <div
            class="object-container"
            data-mark-94075148
          >
            <div
              style="
                display: flex;
                align-items: center;
                height: 30px;
                background-color: rgb(246, 249, 255);
                justify-content: space-between;
              "
              data-mark-93147802
            >
              <div
                style="display: flex"
                data-mark-96547608
              >
                <div
                  style="
                    width: 3px;
                    height: 16px;
                    background-color: rgb(50, 132, 241);
                    margin-left: 8px;
                  "
                  data-mark-17318213
                ></div>

                <span
                  style="
                    font-size: 14px;
                    font-weight: 700;
                    margin-left: 8px;
                  "
                  data-mark-85809689
                >
                  {{ $t('config.Object Definition') }}
                </span>
              </div>

              <div
                v-if="permission?.editObjectDefinition"
                style="display: flex"
                data-mark-82826609
              >
                <div
                  @click="showLogDialog = true"
                  style="
                    cursor: pointer;
                    margin-right: 16px;
                    border: 1px solid rgb(78, 119, 255);
                    border-radius: 2px;
                    color: rgb(78, 119, 255);
                    display: flex;
                    align-items: center;
                    padding: 4px;
                    height: 14px;
                  "
                  data-mark-r24633854="stPlannedPage.vue|range:40-51|random:41032318"
                  data-mark-30674969
                >
                  <img
                    style="width: 16px; height: 16px"
                    src="@/assets/img/edit-st.png"
                    data-mark-20592490
                  />

                  <span
                    style="margin-left: 5px"
                    data-mark-43088254
                  >
                    {{ $t('config.edit') }}
                  </span>
                </div>
              </div>
            </div>

            <div
              style="
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                padding: 8px 0px;
              "
              data-mark-10881392
            >
              <div
                v-for="field in currentFields"
                :key="field.key"
                class="col-item"
                style="
                  padding: 0px 0px 0px 16px;
                  display: flex;
                  align-items: center;
                "
                data-mark-43246822
              >
                <span
                  style="color: rgb(102, 102, 102)"
                  data-mark-32223452
                >
                  {{ field.label }}:
                </span>

                <span
                  v-if="apiData && field.key === 'childrents'"
                  class="overflowClass"
                  style="flex: 1; display: inline-block"
                  data-mark-59194220
                >
                  <overText
                    :users="apiData[field.key]"
                    :property="defaultProperty"
                    data-mark-47907213
                  ></overText>
                </span>

                <span
                  v-else-if="
                    apiData &&
                    field.key === 'stNetworkSceneCatalogCodeList'
                  "
                  class="overflowClass"
                  style="
                    flex: 1;
                    display: inline-block;
                    display: flex;
                  "
                  data-mark-61655238
                >
                  {{ apiData?.[field.key] || '--' }}
                </span>

                <span
                  v-else-if="
                    apiData &&
                    (
                      field.key === 'archivist' ||
                      field.key === 'stOwners' ||
                      field.key === 'stMembers' ||
                      field.key === 'regionalCollaborators' ||
                      field.key === 'stRegionalAdmins' ||
                      (
                        field.key === 'archivist' &&
                        detailData.businessTypeNameCn !==
                          '运营商 & 企业'
                      )
                    )
                  "
                  class="overflowClass"
                  style="flex: 1; display: inline-block"
                  data-mark-55149785
                >
                  <moreUser
                    :displayCount="
                      ['archivist', 'stOwners'].includes(field.key)
                        ? 2
                        : 1
                    "
                    :users="apiData[field.key]"
                    :property="defaultProperty"
                    data-mark-87222575
                  />
                </span>

                <!-- processByGroup -->
                <span
                  v-else-if="
                    apiData &&
                    field.key === 'stRegionalOwners'
                  "
                  class="overflowClass"
                  style="flex: 1; display: inline-block"
                  data-mark-19217034
                >
                  <moreUser
                    :users="apiData[field.key]"
                    :property="defaultProperty"
                    :processByGroup="true"
                    data-mark-25922760
                  ></moreUser>
                </span>

                <span
                  v-else
                  class="overflowClass"
                  style="flex: 1; display: inline-block"
                  :title="apiData?.[field.key] || '--'"
                  data-mark-26565286
                >
                  {{ apiData?.[field.key] || '--' }}
                </span>
              </div>
            </div>
          </div>

          <!-- ==================== Review ==================== -->
          <div
            class="object-container"
            data-mark-59622565
          >
            <div
              style="
                display: flex;
                align-items: center;
                height: 30px;
                background-color: rgb(246, 249, 255);
              "
              data-mark-76249937
            >
              <div
                style="
                  width: 3px;
                  height: 16px;
                  background-color: rgb(50, 132, 241);
                  margin-left: 8px;
                "
                data-mark-33185480
              ></div>

              <span
                style="
                  font-size: 14px;
                  font-weight: 700;
                  margin-left: 8px;
                "
                data-mark-82959883
              >
                {{ $t('config.Review') }}
              </span>

              <span
                v-if="isPermission?.republish"
                :style="{
                  marginLeft: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'rgba(153, 153, 153, 1)',
                }"
                data-mark-61635401
              >
                <el-icon data-mark-26242633>
                  <Warning data-mark-81845834 />
                </el-icon>

                <span
                  style="margin-left: 8px"
                  data-mark-11097307
                >
                  {{ $t('config.upload') }}
                </span>
              </span>

              <div
                v-if="isPermission?.republish"
                style="
                  display: flex;
                  margin-left: auto;
                "
                @click="saveStatus"
                data-mark-69406962
              >
                <div
                  style="
                    cursor: pointer;
                    margin-right: 16px;
                    border: 1px solid rgb(78, 119, 255);
                    border-radius: 2px;
                    color: rgb(78, 119, 255);
                    display: flex;
                    align-items: center;
                    padding: 4px;
                    height: 14px;
                  "
                  data-mark-r77601113="stPlannedPage.vue|range:111-122|random:97522303"
                  data-mark-45787930
                >
                  <span
                    style="margin-left: 5px"
                    data-mark-55124480
                  >
                    {{ $t('config.save') }}
                  </span>
                </div>
              </div>
            </div>

            <!-- Review Minutes -->
            <div
              style="
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                margin-top: 8px;
                position: relative;
              "
              data-mark-66970310
            >
              <span
                :class="{
                  require:
                    selectedType === 'global' ||
                    selectedType === 'strategy',
                }"
                style="
                  display: inline-block;
                  width: 105px;
                  margin-right: 16px;
                  margin-left: 16px;
                  align-self: baseline;
                  padding-top: 3px;
                "
                :style="{
                  width:
                    locale === 'en-US'
                      ? '160px'
                      : '105px',
                }"
                data-mark-94608339
              >
                {{ $t('config.Review Minutes') }} :
              </span>

              <el-tooltip
                :disabled="true"
                placement="top"
                data-mark-r79489625="stPlannedPage.vue|range:134-149|random:98715704"
                data-mark-95526831
              >
                <template
                  #content
                  data-mark-31278119
                >
                  <div
                    style="
                      display: flex;
                      align-items: center;
                      gap: 5px;
                    "
                    data-mark-r69026600="stPlannedPage.vue|range:134-149|random:98715704"
                    data-mark-58479090
                  >
                    <el-icon
                      style="color: red"
                      data-mark-r29367966="stPlannedPage.vue|range:134-149|random:98715704"
                      data-mark-98450012
                    >
                      <WarningFilled
                        data-mark-r34358458="stPlannedPage.vue|range:134-149|random:98715704"
                        data-mark-82004013
                      />
                    </el-icon>
                  </div>
                </template>

                <div>
                  <div class="uploadFileContainer">
                    <upload
                      :check="uplaodCheck"
                      :uploadBtnText="$t('upload.upload')"
                      :isEdit="
                        isPermission?.editObjectDefinition
                      "
                      :files="uploadFile"
                      :isCollapse="true"
                      :isExpanded="true"
                      @success="uploadSuccess"
                    ></upload>
                  </div>
                </div>
              </el-tooltip>
            </div>

            <!-- Remarks -->
            <div
              style="
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                margin-top: 8px;
              "
            >
              <span
                style="
                  display: inline-block;
                  width: 105px;
                  margin-right: 16px;
                  margin-left: 16px;
                  align-self: baseline;
                  padding-top: 3px;
                "
                :style="{
                  width:
                    locale === 'en-US'
                      ? '160px'
                      : '105px',
                }"
              >
                {{ $t('config.Remarks') }} :
              </span>

              <el-input
                v-model="textarea"
                style="width: 800px"
                type="textarea"
                show-word-limit
                :rows="2"
                :disabled="
                  !isPermission?.editObjectDefinition
                "
                :placeholder="$t('config.Please input')"
              />
            </div>

            <!-- global / strategy -->
            <template
              v-if="
                selectedType === 'global' ||
                selectedType === 'strategy'
              "
            >
              <div
                style="
                  display: flex;
                  flex-wrap: wrap;
                  align-items: center;
                  margin-top: 8px;
                  position: relative;
                "
                data-mark-53871764
              >
                <span
                  :class="{ require: false }"
                  style="
                    display: inline-block;
                    width: 105px;
                    margin-right: 16px;
                    margin-left: 16px;
                    align-self: baseline;
                    padding-top: 3px;
                  "
                  :style="{
                    width:
                      locale === 'en-US'
                        ? '160px'
                        : '105px',
                  }"
                  data-mark-25413108
                >
                  {{ $t('config.Frontline trial report') }} :
                </span>

                <el-tooltip
                  :disabled="true"
                  placement="top"
                  data-mark-r10149046="stPlannedPage.vue|range:176-191|random:45184613"
                  data-mark-35280094
                >
                  <template
                    #content
                    data-mark-44156854
                  >
                    <div
                      style="
                        display: flex;
                        align-items: center;
                        gap: 5px;
                      "
                      data-mark-r58210706="stPlannedPage.vue|range:176-191|random:45184613"
                      data-mark-90077479
                    >
                      <el-icon
                        style="color: red"
                        data-mark-r97274940="stPlannedPage.vue|range:176-191|random:45184613"
                        data-mark-44356973
                      >
                        <WarningFilled
                          data-mark-r35295382="stPlannedPage.vue|range:176-191|random:45184613"
                          data-mark-21953363
                        />
                      </el-icon>
                    </div>
                  </template>

                  <div>
                    <div class="uploadFileContainer">
                      <upload
                        :check="uplaodCheck"
                        :uploadBtnText="$t('upload.upload')"
                        :isEdit="
                          isPermission?.editObjectDefinition
                        "
                        :files="trialUploadFile"
                        :isCollapse="true"
                        @success="trialUploadSuccess"
                      ></upload>
                    </div>
                  </div>
                </el-tooltip>

                <span
                  v-if="isPermission?.republish"
                  :style="{
                    marginLeft: '8px',
                    color: 'rgba(153, 153, 153, 1)',
                    position: 'absolute',
                    left:
                      locale === 'en-US'
                        ? '286px'
                        : '223px',
                    top: '9px',
                  }"
                >
                  <div
                    @click="downloadTemplate"
                    style="
                      display: flex;
                      align-items: center;
                      cursor: pointer;
                    "
                    :title="
                      $t('strategy.downloadTemplate')
                    "
                  >
                    <span class="down"></span>

                    <span style="color: #8d8d8d">
                      {{
                        $t(
                          'strategy.downloadTemplate',
                        )
                      }}
                    </span>
                  </div>
                </span>
              </div>

              <div
                style="
                  display: flex;
                  flex-wrap: wrap;
                  align-items: center;
                  margin-top: 8px;
                "
              >
                <span
                  style="
                    display: inline-block;
                    width: 105px;
                    margin-right: 16px;
                    margin-left: 16px;
                    align-self: baseline;
                    padding-top: 3px;
                  "
                  :style="{
                    width:
                      locale === 'en-US'
                        ? '160px'
                        : '105px',
                  }"
                >
                  {{ $t('config.Trial Report Remarks') }} :
                </span>

                <el-input
                  v-model="trialReport"
                  style="width: 800px"
                  type="textarea"
                  show-word-limit
                  :rows="2"
                  :disabled="
                    !isPermission?.editObjectDefinition
                  "
                  :placeholder="$t('config.Please input')"
                />
              </div>
            </template>
          </div>

          <!-- ==================== S.T. 发布 ==================== -->
          <div
            v-if="
              detailData?.sceneType === 'global' ||
              detailData?.sceneType === 'strategy'
            "
            style="margin-top: 8px"
            class="object-container"
          >
            <div
              style="
                display: flex;
                align-items: center;
                height: 30px;
                background-color: rgb(246, 249, 255);
                justify-content: space-between;
              "
            >
              <div style="display: flex">
                <div
                  style="
                    width: 3px;
                    height: 16px;
                    background-color: rgb(50, 132, 241);
                    margin-left: 8px;
                  "
                ></div>

                <span
                  style="
                    font-size: 14px;
                    font-weight: 700;
                    margin-left: 8px;
                  "
                >
                  {{
                    locale === 'en-US'
                      ? 'S.T. Publish'
                      : 'S.T.发布'
                  }}
                </span>
              </div>

              <div
                v-if="permission?.editObjectDefinition"
                style="display: flex"
              >
                <div
                  @click="showLog"
                  style="
                    cursor: pointer;
                    margin-right: 16px;
                    border: 1px solid rgb(78, 119, 255);
                    border-radius: 2px;
                    color: rgb(78, 119, 255);
                    display: flex;
                    align-items: center;
                    padding: 4px;
                    height: 14px;
                  "
                >
                  <span>
                    {{
                      locale === 'en-US'
                        ? 'Log'
                        : '日志'
                    }}
                  </span>
                </div>
              </div>
            </div>

            <div
              style="
                display: flex;
                flex-direction: column;
                gap: 8px;
                padding: 8px 16px;
              "
            >
              <div
                style="
                  width: 100%;
                  display: flex;
                "
              >
                <span>
                  {{
                    locale === 'en-US'
                      ? 'Application notes: '
                      : '申请说明:'
                  }}
                </span>

                <span
                  class="multi-ellipsis"
                  style="flex: 1"
                  :title="applyNotesForm || '--'"
                >
                  {{ applyNotesForm || '--' }}
                </span>
              </div>

              <div
                v-if="rejectionOpinionForm"
                style="
                  width: 100%;
                  display: flex;
                "
              >
                <span>
                  {{
                    locale === 'en-US'
                      ? 'Rejection comments: '
                      : '驳回意见:'
                  }}
                </span>

                <span
                  class="multi-ellipsis"
                  style="flex: 1"
                  :title="
                    rejectionOpinionForm || '--'
                  "
                >
                  {{ rejectionOpinionForm || '--' }}
                </span>
              </div>

              <div
                v-if="!rejectionOpinionForm"
                style="
                  width: 100%;
                  display: flex;
                "
              >
                <span>
                  {{
                    locale === 'en-US'
                      ? 'Release notes: '
                      : '发布说明:'
                  }}
                </span>

                <span
                  class="multi-ellipsis"
                  style="flex: 1"
                  :title="publishTextForm || '--'"
                >
                  {{ publishTextForm || '--' }}
                </span>
              </div>
            </div>
          </div>

          <!-- ==================== Element Construction ==================== -->
          <div
            class="object-container"
            style="margin-top: 8px"
          >
            <div
              style="
                display: flex;
                align-items: center;
                height: 30px;
                background-color: rgb(246, 249, 255);
                justify-content: space-between;
              "
            >
              <div
                style="
                  display: flex;
                  flex: 1;
                  min-width: 0px;
                "
              >
                <div
                  style="
                    width: 3px;
                    height: 16px;
                    background-color: rgb(50, 132, 241);
                    margin-left: 8px;
                  "
                ></div>

                <span
                  style="
                    font-size: 14px;
                    font-weight: 700;
                    margin-left: 8px;
                    margin-right: 8px;
                  "
                >
                  {{ $t('config.element construction') }}
                </span>

                <div
                  v-if="subList.length"
                  style="
                    flex: 1;
                    min-width: 0px;
                  "
                >
                  <div class="tabs-header">
                    <el-tooltip
                      popper-class="materialTypopover"
                      :content="
                        $t(
                          'config.You can only view the rendering effect of S.T., but cannot configure elements.',
                        )
                      "
                      placement="top"
                    >
                      <div
                        @click="setActiveTab('main')"
                        :class="[
                          'tab',
                          {
                            active:
                              activeTab === 'main',
                          },
                        ]"
                      >
                        <span
                          :title="
                            detailData &&
                            (
                              locale === 'en-US'
                                ? detailData.nameEn
                                : detailData.nameCn
                            )
                          "
                          class="subText"
                          style="
                            display: inline-block;
                          "
                        >
                          {{
                            detailData &&
                            (
                              locale === 'en-US'
                                ? detailData.nameEn
                                : detailData.nameCn
                            )
                          }}
                        </span>

                        <i
                          style="
                            margin-left: 8px;
                            display: none;
                          "
                          class="eye-image"
                        ></i>
                      </div>
                    </el-tooltip>

                    <div
                      style="
                        height: 14px;
                        width: 1px;
                        background-color: rgb(230, 230, 230);
                        margin: 0 8px;
                      "
                    ></div>

                    <span>
                      {{ $t('config.Sub-Scenario') }}:
                    </span>

                    <div
                      style="
                        display: flex;
                        align-items: center;
                        flex: 1;
                        min-width: 0px;
                      "
                    >
                      <div
                        id="subList-container"
                        class="subList-container"
                        style="
                          display: flex;
                          align-items: center;
                          flex: 1;
                          min-width: 0px;
                        "
                      >
                        <div
                          v-for="(tab, index) in subList"
                          :key="index"
                          class="item"
                          style="margin-right: 32px"
                          :class="[
                            'tab',
                            {
                              active:
                                activeTab === index,
                            },
                          ]"
                        >
                          <el-tooltip
                            popper-class="materialTypopover"
                            :content="
                              $t(
                                'config.Click the edit button on the right to enter the element configuration of the sub-scenario.',
                              )
                            "
                            placement="top"
                          >
                            <span
                              class="subText"
                              style="
                                display: inline-block;
                              "
                              :title="
                                locale === 'en-US'
                                  ? tab.nameEn
                                  : tab.nameCn
                              "
                              @click="
                                setActiveTab(
                                  index,
                                  tab,
                                )
                              "
                            >
                              {{
                                locale === 'en-US'
                                  ? tab.nameEn
                                  : tab.nameCn
                              }}
                            </span>
                          </el-tooltip>
                        </div>
                      </div>

                      <div
                        v-if="
                          currentParentSt.isShowIcon
                        "
                        class="tabIcon"
                        style="
                          flex: 0 0 fit-content;
                        "
                      >
                        <img
                          v-if="
                            currentParentSt.isShowLeftIcon
                          "
                          src="@/assets/img/before.png"
                          @click="moveST('last')"
                          class="leftIcon"
                        />

                        <img
                          v-if="
                            currentParentSt.isShowRightIcon
                          "
                          src="@/assets/img/next.png"
                          @click="moveST('next')"
                          class="rightIcon"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div style="display: flex">
                <div
                  v-if="
                    permission?.elementConstruction &&
                    subId
                  "
                  @click="addFeedBack(subId)"
                  style="
                    cursor: pointer;
                    border: 1px solid rgb(78, 119, 255);
                    border-radius: 2px;
                    color: rgb(78, 119, 255);
                    display: flex;
                    align-items: center;
                    padding: 4px;
                    height: 14px;
                  "
                >
                  <img
                    style="
                      width: 16px;
                      height: 16px;
                    "
                    src="@/assets/img/edit-st.png"
                  />

                  <span style="margin-left: 5px">
                    {{ $t('config.edit') }}
                  </span>
                </div>

                <img
                  style="
                    width: 24px;
                    height: 24px;
                    margin-right: 16px;
                    margin-left: 8px;
                  "
                  @click="fullIframe"
                  src="@/assets/img/enlarge-st.png"
                />
              </div>
            </div>

            <fullBtn
              ref="fullBtnRef"
              style="display: none"
              :currentIframeInfo="{
                url: farmeStEmbed,
              }"
            ></fullBtn>

            <div
              style="
                height: 780px;
                margin-top: 16px;
              "
            >
              <iframe
                v-if="refreshIframe"
                :src="farmeStEmbed"
                frameborder="0"
                :class="{
                  fullIframe: showIframeFull,
                }"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div>

        <!-- ==================== 底部按钮 ==================== -->
        <div class="footer-sticky">
          <div class="dialog-bottom-footer">
            <div
              class="td-btn cancel"
              @click="backTo"
              style="display: none"
            >
              {{ $t('config.cancel') }}
            </div>

            <div
              v-if="showRejectButton"
              class="td-btn cancel"
              @click="rejectFn"
            >
              {{
                locale === 'en-US'
                  ? 'Reject'
                  : '驳回'
              }}
            </div>

            <!-- 撤回发布申请 -->
            <div
              v-if="showWithdrawButton"
              class="td-btn cancel"
              @click="handleWithdrawPublish"
            >
              {{
                locale === 'en-US'
                  ? 'Withdraw'
                  : '撤回'
              }}
            </div>

            <!-- 申请发布 -->
            <el-tooltip
              :popper-class="'tooltip-opacity'"
              :disabled="!hasApplyPublish"
              placement="top"
            >
              <template #content>
                <div
                  style="
                    display: flex;
                    align-items: center;
                    gap: 5px;
                  "
                  data-mark-53196394
                >
                  <el-icon
                    style="color: red"
                    data-mark-76789654
                  >
                    <WarningFilled
                      data-mark-79156894
                    />
                  </el-icon>

                  <span
                    v-if="locale === 'en-US'"
                    data-mark-43844703
                  >
                    The publish application for this S.T. has
                    been submitted to the approver. View the
                    record in the
                    <span
                      class="click-link"
                      @click="openApplyLink"
                      data-mark-39408956
                    >
                      log
                    </span>
                    .
                  </span>

                  <span
                    v-else
                    data-mark-26888128
                  >
                    当前S.T.的发布申请已提交至权签人审批,可在
                    <span
                      class="click-link"
                      @click="openApplyLink"
                      data-mark-43119932
                    >
                      {{
                        locale === 'en-US'
                          ? 'Log'
                          : '日志'
                      }}
                    </span>
                    中查看记录。
                  </span>
                </div>
              </template>

              <div
                v-if="showApAplyButton"
                style="
                  width: fit-content;
                  padding: 0 16px;
                  border: 1px solid #4e77ff;
                  color: #4e77ff;
                "
                class="td-btn cancel"
                :class="{
                  'confirm-disbale':
                    hasApplyPublish,
                }"
                @click="handleApplyPublish"
              >
                {{
                  locale === 'en-US'
                    ? 'Apply to Publish'
                    : '申请发布'
                }}
              </div>
            </el-tooltip>

            <!-- 发布 -->
            <el-tooltip
              :popper-class="'tooltip-opacity'"
              :disabled="
                !(
                  !uploadStauts ||
                  !canPublish ||
                  (
                    !hasApplyPublish &&
                    published !== 1
                  ) ||
                  (
                    !isPermission?.authorizedApprover &&
                    detailData?.sceneType === 'global' &&
                    hasApplyPublish
                  )
                )
              "
              placement="top"
            >
              <template #content>
                <div
                  v-if="!canPublish"
                  style="
                    display: flex;
                    align-items: center;
                    gap: 5px;
                  "
                  data-mark-90688375
                >
                  <el-icon
                    style="color: red"
                    data-mark-29812132
                  >
                    <WarningFilled
                      data-mark-36454687
                    />
                  </el-icon>

                  <span data-mark-21532384>
                    {{
                      locale === 'en-US'
                        ? 'No publish permission'
                        : '无发布权限'
                    }}
                  </span>
                </div>

                <div
                  v-else-if="
                    !hasApplyPublish &&
                    published !== 1
                  "
                  style="
                    display: flex;
                    align-items: center;
                    gap: 5px;
                  "
                  data-mark-68420635
                >
                  <span data-mark-63483410>
                    {{
                      locale === 'en-US'
                        ? 'This S.T. has not been submitted for publishing. A publish application is required before publishing.'
                        : '该S.T.尚未提交发布申请,需提交申请后,方可发布。'
                    }}
                  </span>
                </div>

                <div
                  v-else-if="
                    !isPermission?.authorizedApprover &&
                    hasApplyPublish &&
                    detailData?.sceneType === 'global'
                  "
                  style="
                    display: flex;
                    align-items: center;
                    gap: 5px;
                  "
                  data-mark-10675436
                >
                  <span
                    v-if="locale === 'en-US'"
                    data-mark-25536749
                  >
                    The publish application for this S.T. has
                    been submitted to the approver. View the
                    record in the
                    <span
                      class="click-link"
                      @click="openApplyLink"
                      data-mark-98584645
                    >
                      log
                    </span>
                    .
                  </span>

                  <span
                    v-else
                    data-mark-93411282
                  >
                    当前S.T.的发布申请已提交至权签人审批,可在
                    <span
                      class="click-link"
                      @click="openApplyLink"
                      data-mark-67860016
                    >
                      {{
                        locale === 'en-US'
                          ? 'Log'
                          : '日志'
                      }}
                    </span>
                    中查看记录。
                  </span>
                </div>
              </template>

              <el-button
                type="primary"
                :loading="publishLoading"
                class="td-btn confirm"
                :class="{
                  'confirm-disbale':
                    !uploadStauts ||
                    !canPublish ||
                    (
                      !hasApplyPublish &&
                      published !== 1
                    ) ||
                    (
                      !isPermission?.authorizedApprover &&
                      hasApplyPublish &&
                      detailData?.sceneType === 'global'
                    ),
                }"
                @click="handlePublish"
              >
                {{
                  isAgreeMode
                    ? (
                        locale === 'en-US'
                          ? 'Agree'
                          : '同意'
                      )
                    : isPublished
                      ? $t('config.Republish')
                      : $t('config.publish')
                }}
              </el-button>
            </el-tooltip>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== 编辑弹窗 ==================== -->
    <stDialog
      id="stDialog"
      v-if="showLogDialog"
      @closeDialog="showLogDialog = false"
      @refresh="refresh"
      :formId="stId"
      :regionCode="regionCode"
    ></stDialog>

    <!-- ==================== 发布确认弹窗 ==================== -->
    <BaseDialog
      :headerText="
        isAgreeMode
          ? (
              locale === 'en-US'
                ? 'Agree'
                : '同意'
            )
          : $t('config.Hints')
      "
      v-if="isShowDeleCardDialog"
      @cancel="
        isShowDeleCardDialog =
          !isShowDeleCardDialog
      "
      @confirm="confirmDeleteCard"
      style="z-index: 2000"
      :dialogStyle="{
        'min-height': 'auto',
      }"
      :btnInfo="editTaskDialogBtnInfo"
    >
      <div
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          margin: 24px 16px;
          position: relative;
          width: 100%;
          flex-direction: column;
        "
      >
        <div
          style="
            display: flex;
            background-color: rgb(237, 244, 255);
            width: 100%;
            padding: 8px 8px;
            box-sizing: border-box;
          "
        >
          <div
            style="
              display: flex;
              justify-content: flex-end;
            "
          >
            <img
              style="
                height: 24px;
                width: 24px;
                margin-right: 13px;
              "
              src="@/assets/img/info-circle.png"
            />
          </div>

          <div
            style="
              display: flex;
              flex-direction: column;
            "
          >
            <span style="font-size: 14px">
              {{ $t('config.notify') }}
            </span>

            <div
              style="
                font-size: 14px;
                color: #323233;
                display: flex;
                flex-wrap: wrap;
                width: 461px;
              "
            >
              {{
                $t(
                  'config.Are you sure you want to publish it?',
                )
              }}“{{
                locale === 'en-US'
                  ? detailData.nameEn
                  : detailData.nameCn
              }}”?
            </div>
          </div>
        </div>

        <div
          v-if="
            (
              detailData?.sceneType === 'global' &&
              published !== 1
            ) ||
            (
              detailData?.sceneType === 'global' &&
              published == 1 &&
              hasApplyPublish
            )
          "
          style="
            display: flex;
            align-items: center;
            margin-top: 16px;
            width: 100%;
          "
        >
          <span
            style="
              display: inline-block;
              margin-right: 8px;
              align-self: baseline;
              padding-top: 3px;
              font-size: 14px;
            "
          >
            {{
              locale === 'en-US'
                ? 'Application notes'
                : '申请说明'
            }}:
          </span>

          <span
            class="multi-ellipsis-2"
            style="
              max-width: 435px;
              word-break: break-word;
              font-size: 14px;
            "
            :title="applyNotesForm"
          >
            {{ applyNotesForm }}
          </span>
        </div>

        <div
          style="
            display: flex;
            align-items: center;
            margin-top: 16px;
            width: 100%;
          "
        >
          <span
            style="
              display: inline-block;
              margin-right: 8px;
              align-self: baseline;
              padding-top: 3px;
              font-size: 14px;
            "
          >
            {{ $t('config.Release Notes') }}:
          </span>

          <el-input
            v-model="publishText"
            style="width: 442px"
            type="textarea"
            show-word-limit
            :rows="2"
            :placeholder="$t('config.Please input')"
          />
        </div>

        <div
          style="
            display: flex;
            align-items: flex-start;
            margin-top: 16px;
            width: 100%;
          "
        >
          <span
            style="
              display: inline-block;
              margin-right: 8px;
              padding-top: 5px;
              font-size: 14px;
            "
          >
            {{ $t('config.Automatically send emails') }}:
          </span>

          <div
            style="flex: 1"
            class="sendEmail"
          >
            <el-radio-group v-model="sendEmail">
              <el-radio :label="false">
                {{
                  locale === 'en-US'
                    ? 'Do not send email notifications'
                    : '不发送邮件通知'
                }}
              </el-radio>

              <el-radio :label="true">
                {{
                  locale === 'en-US'
                    ? 'Send email notifications'
                    : '发送邮件通知'
                }}
              </el-radio>
            </el-radio-group>

            <div
              :style="{
                visibility: sendEmail
                  ? 'visible'
                  : 'hidden',
              }"
              style="
                margin-top: 12px;
                background-color: rgb(239, 239, 239);
                padding: 8px;
              "
            >
              <div
                style="
                  margin-bottom: 8px;
                  font-size: 14px;
                  color: rgba(51, 51, 51, 1);
                  font-weight: 600;
                "
              >
                {{
                  locale === 'en-US'
                    ? 'To: S.T. Owner, Cc: S.T. Administrator.'
                    : '主送 : S.T. Owner , 密送 : S.T. 管理员。'
                }}
              </div>

              <div>
                <el-checkbox
                  v-model="notifyStakeholders"
                >
                  <span>
                    {{
                      locale === 'en-US'
                        ? 'Copied to other relevant personnel of the S.T. as well.'
                        : '同时抄送该S.T.其他相关人员'
                    }}
                  </span>

                  <span
                    style="
                      font-size: 12px;
                      color: rgba(102, 102, 102, 1);
                    "
                  >
                    {{
                      locale === 'en-US'
                        ? '(such as archivist, S.T. Member, etc.)'
                        : '(如档案管理员、S.T.Member等)'
                    }}
                  </span>
                </el-checkbox>
              </div>

              <div v-if="published == 1">
                <el-checkbox
                  v-model="notifyFollowers"
                >
                  <span>
                    {{
                      locale === 'en-US'
                        ? "And also cc the S.T.'s followers."
                        : '同时密送该S.T.的关注者'
                    }}
                  </span>
                </el-checkbox>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseDialog>

    <!-- ==================== 申请发布弹窗 ==================== -->
    <BaseDialog
      :headerText="
        locale === 'en-US'
          ? 'Publish Application'
          : '申请发布'
      "
      v-if="isShowApplydDialog"
      @cancel="
        isShowApplydDialog =
          !isShowApplydDialog
      "
      @confirm="confirmApply"
      style="z-index: 2000"
      :dialogStyle="{
        'min-height': 'auto',
      }"
      :btnInfo="editTaskDialogBtnInfo"
    >
      <div
        style="
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 24px 16px;
          position: relative;
          width: 560px;
          flex-direction: column;
        "
      >
        <div
          style="
            display: flex;
            align-items: center;
            width: 85%;
            flex-direction: column;
          "
        >
          <div
            v-if="
              detailData?.sceneType === 'global' ||
              detailData?.sceneType === 'strategy'
            "
            style="
              display: flex;
              margin-top: 16px;
              width: 100%;
              justify-content: space-between;
            "
          >
            <span
              :class="{ require: true }"
              style="
                flex: 0 0 auto;
                font-size: 14px;
                font-weight: 400;
                color: rgba(51, 51, 51, 1);
              "
            >
              {{
                locale === 'en-US'
                  ? 'Approver:'
                  : '权签人:'
              }}
            </span>

            <el-select
              popper-class="custom-select-dropdown"
              v-model="ApproveValue"
              collapse-tags
              :max-collapse-tags="1"
              multiple
              :placeholder="
                locale === 'en-US'
                  ? 'Please select'
                  : '请选择'
              "
              :style="
                locale === 'en-US'
                  ? {
                      flex: '0 1 345px',
                    }
                  : {
                      flex: 1,
                    }
              "
            >
              <el-option
                v-for="item in ApproveOptions"
                :key="item.userAccount"
                :label="getDisplayLabel(item)"
                :value="item.userAccount"
              >
                <div class="option-row">
                  <!--
                    这里只是展示状态,
                    真正选中还是由 el-option 控制
                  -->
                  <el-checkbox
                    :model-value="
                      ApproveValue.includes(
                        item.userAccount,
                      )
                    "
                    @click.prevent
                  >
                    {{ getDisplayLabel(item) }}
                  </el-checkbox>
                </div>
              </el-option>
            </el-select>
          </div>

          <div
            style="
              display: flex;
              margin-top: 16px;
              width: 100%;
            "
          >
            <span
              style="
                flex: 0 0 auto;
                font-size: 14px;
                font-weight: 400;
                color: rgba(51, 51, 51, 1);
                white-space: pre;
              "
            >
              {{
                locale === 'en-US'
                  ? 'Application Notes: '
                  : '申请说明:'
              }}
            </span>

            <el-input
              show-word-limit
              :maxlength="500"
              type="textarea"
              style="flex: 1"
              v-model="applyNotes"
              :placeholder="
                locale === 'en-US'
                  ? 'Please enter the Application Notes'
                  : '请输入申请说明'
              "
            ></el-input>
          </div>

          <span
            style="
              display: inline-block;
              margin-right: 8px;
              margin-top: 16px;
              align-self: baseline;
              padding-top: 3px;
              font-size: 14px;
            "
          >
            {{
              locale === 'en-US'
                ? 'After submission, a W3 task will be automatically sent to the approver. You can view the record in "W3-Applications" or "uGTM-Applications". Continue?'
                : '提交后,系统将自动发送W3待办提醒,您可通过 “W3-我的申请“ 或 “uGTM工作台-我的申请” 查看记录,是否继续?'
            }}
          </span>
        </div>
      </div>
    </BaseDialog>

    <!-- ==================== 撤回发布申请弹窗 ==================== -->
    <BaseDialog
      :headerText="
        locale === 'en-US'
          ? 'Withdraw Publish Application'
          : '撤回发布申请'
      "
      v-if="isShowWithdrawDialog"
      @cancel="closeWithdrawDialog"
      @confirm="confirmWithdrawPublish"
      :btnInfo="withdrawDialogBtnInfo"
      style="z-index: 2000"
      :dialogStyle="{
        'min-height': 'auto',
      }"
    >
      <div
        style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 500px;
          margin: 24px 0;
          max-width: calc(99vw);
        "
      >
        <div
          style="
            display: flex;
            width: 85%;
          "
        >
          <span
            class="require"
            style="
              flex: 0 0 auto;
              font-size: 14px;
              font-weight: 400;
              color: rgba(51, 51, 51, 1);
              margin-right: 16px;
            "
          >
            {{
              locale === 'en-US'
                ? 'Withdrawal statement:'
                : '撤回声明:'
            }}
          </span>

          <el-input
            v-model="withdrawStatement"
            :disabled="withdrawLoading"
            show-word-limit
            :maxlength="500"
            type="textarea"
            :rows="3"
            style="flex: 1"
            :placeholder="
              locale === 'en-US'
                ? 'Please enter the withdrawal statement'
                : '请输入撤回声明'
            "
          ></el-input>
        </div>
      </div>
    </BaseDialog>

    <!-- ==================== 发布日志 ==================== -->
    <BaseDialog
      :headerText="$t('log.Audit Log')"
      v-if="showStReviewLog"
      @cancel="
        showStReviewLog =
          !showStReviewLog
      "
      :btnInfo="editLogDialogBtnInfo"
      style="z-index: 2000"
      :dialogStyle="{
        'min-height': 'auto',
      }"
    >
      <div
        style="
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 1618px;
          margin: 24px 0;
          max-width: calc(99vw);
          max-height: calc(100vh - 299px);
          overflow: auto;
        "
      >
        <stReviewLog
          :stId="stId"
        ></stReviewLog>
      </div>
    </BaseDialog>

    <!-- ==================== 驳回弹窗 ==================== -->
    <BaseDialog
      :headerText="
        locale === 'en-US'
          ? 'Reject'
          : '驳回'
      "
      v-if="showRejectDialog"
      @cancel="
        showRejectDialog =
          !showRejectDialog
      "
      :btnInfo="editTaskDialogBtnInfo"
      style="z-index: 2000"
      @confirm="rejectPublish"
      :dialogStyle="{
        'min-height': 'auto',
      }"
    >
      <div
        style="
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 500px;
          margin: 24px 0;
          max-width: calc(99vw);
        "
      >
        <div
          style="
            display: flex;
            align-items: center;
            margin-top: 16px;
            width: 85%;
            flex-direction: column;
          "
        >
          <div
            style="
              display: flex;
              width: 100%;
            "
          >
            <span
              class="require"
              style="
                font-size: 14px;
                font-weight: 400;
                color: rgba(51, 51, 51, 1);
                margin-right: 16px;
              "
            >
              {{
                locale === 'en-US'
                  ? 'Rejection comments:'
                  : '驳回意见:'
              }}
            </span>

            <el-input
              show-word-limit
              :maxlength="500"
              type="textarea"
              style="flex: 1"
              v-model="rejectionOpinion"
              :placeholder="
                locale === 'en-US'
                  ? 'Please enter a Rejection comments'
                  : '请输入驳回意见'
              "
            ></el-input>
          </div>
        </div>
      </div>
    </BaseDialog>
  </div>
</template>

<script setup>
import {
  ref,
  getCurrentInstance,
  defineEmits,
  defineProps,
  watch,
  onMounted,
  onUnmounted,
  computed,
  defineExpose,
  nextTick,
} from 'vue';

import PublicHeader from '@/views/PublicHeader.vue';
import upload from '@/components/common/upload/upload.vue';
import BaseDialog from '@/components/common/dialog/BaseDialog.vue';
import stReviewLog from './stReviewLog';
import stDialog from '@/components/gridLayout/cards/stDialog.vue';
import overText from '@/components/common/user/overText.vue';
import moreUser from '@/components/common/user/moreUser.vue';
import fullBtn from '@/components/common/fullBtn';

import { useStore } from 'vuex';
import { usesubsystemStore } from '@/store/subsystemUrl';
import { useRouter, useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useI18n } from 'vue-i18n';
import { reportEvent } from '@/utils/util.js';

const { locale, t } = useI18n();
const route = useRoute();
const router = useRouter();

const { proxy } = getCurrentInstance();
const store = useStore();

/**
 * 当前激活 Tab
 */
const activeTab = ref(0);

/**
 * 邮件通知相关
 */
const notifyStakeholders = ref(true);
const notifyFollowers = ref(true);

const sendEmail = ref(true);

/**
 * 权签人
 */
const ApproveValue = ref([]);
const ApproveOptions = ref([]);

/**
 * 上传状态
 */
const uploadStauts = computed(() => {
  let status = true;

  return status;
});

/**
 * 页面状态
 */
const statusShow = ref(false);

const showStReviewLog = ref(false);
const showRejectDialog = ref(false);
const publishLoading = ref(false);

const showLog = (row) => {
  showStReviewLog.value = true;
};

const rejectFn = (row) => {
  showRejectDialog.value = true;
};

/**
 * 上传文件校验
 */
const uplaodCheck = computed(() => {
  return {
    accept:
      '.ppt,.pptx,.pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.msg,.eml',

    acceptTips: t('upload.formats'),

    // 当前仅支持上传PDF和Office
    // （如.msg、.docx、.xlsx、.pptx等）文档格式。
    tips: t('upload.tips'),

    // 文件大小限制，单位 M
    size: 50,

    sizeTips: '',
  };
});

/**
 * 是否已有发布申请
 */
const hasApplyStatus = ref(false);

const hasApplyPublish = computed(() => {
  if (detailData.value?.sceneType === 'global') {
    return hasApplyStatus.value;
  }

  return true;
});

/**
 * 权限
 */
const permission = ref({});

/**
 * 默认申请说明
 */
let applyDefaultText =
  locale.value === 'en-US'
    ? 'The S.T. document has been reviewed and approved, and the minutes have been uploaded. Please review and release it.'
    : 'S.T.档案已评审通过,纪要已上传,请审批发布。';

const applyNotes = ref(
  locale.value === 'en-US'
    ? 'The S.T. document has been reviewed and approved, and the minutes have been uploaded. Please review and release it.'
    : 'S.T.档案已评审通过,纪要已上传,请审批发布。',
);

const rejectionOpinion = ref('');

const isPermission = computed(() => {
  return permission.value;
});

/**
 * 是否展示撤回发布申请按钮
 *
 * 使用接口返回的真实申请状态 hasApplyStatus，避免非 global
 * 场景下 hasApplyPublish 固定为 true 导致按钮误显示。
 */
const showWithdrawButton = computed(() => {
  const isPublishApplicationScene = [
    'global',
    'strategy',
  ].includes(
    detailData.value?.sceneType,
  );

  return (
    isPublishApplicationScene &&
    Boolean(hasApplyStatus.value) &&
    Boolean(
      isPermission.value?.applyPublish,
    )
  );
});

/**
 * Strategy Tree
 */
const strategyTree = ref([]);

const isShowDeleCardDialog = ref(false);

let flag = null;

function getSceneTree(type) {
  let parasm = '?sceneSourceType=strategy';

  flag = proxy.$axios
    .get(
      `${proxy.INTERFACE.getExpcloudDomain()}/ugtm/api/v1/stNetworkSceneCatalog/tree${parasm}`,
    )
    .then((res) => {
      if (res?.data?.data?.length) {
        strategyTree.value =
          res.data.data[0].child;
      } else {
        strategyTree.value = [];
      }
    });
}

getSceneTree('strategy');

/**
 * 发布状态
 */
const published = ref('');

/**
 * 是否拥有发布权限
 */
const canPublish = computed(() => {
  return published.value === 1
    ? isPermission?.value?.republish
    : isPermission?.value?.publish;
});

/**
 * 是否展示申请发布按钮
 */
const showApAplyButton = computed(() => {
  return (
    (
      detailData.value?.sceneType === 'global' ||
      detailData.value?.sceneType === 'strategy'
    ) &&
    published.value !== 1 &&
    isPermission?.value?.applyPublish
  );
});

/**
 * 是否展示驳回按钮
 */
const showRejectButton = computed(() => {
  let orgin =
    (
      detailData.value?.sceneType === 'global' ||
      detailData.value?.sceneType === 'strategy'
    ) &&
    hasApplyPublish.value &&
    isPermission?.value?.authorizedApprover;

  let uncheck =
    !uploadStauts.value ||
    !canPublish.value ||
    (
      !hasApplyPublish.value &&
      published.value !== 1
    ) ||
    (
      isPermission.value?.publish &&
      !isPermission.value
        ?.authorizedApprover &&
      detailData.value?.sceneType ===
        'global'
    );

  return !uncheck && orgin;
});

/**
 * 是否已经发布
 */
const isPublished = computed(() => {
  return Number(published.value) === 1;
});

/**
 * 发布按钮禁用状态
 */
const isPublishDisabled = computed(() => {
  return (
    !uploadStauts.value ||
    !canPublish.value ||
    (
      !hasApplyPublish.value &&
      !isPublished.value
    ) ||
    (
      isPermission.value?.publish &&
      !isPermission.value
        ?.authorizedApprover &&
      detailData.value?.sceneType ===
        'global'
    )
  );
});

/**
 * 是否处于审批同意模式
 */
const isAgreeMode = computed(() => {
  return (
    detailData.value?.sceneType ===
      'global' &&
    isPublished.value &&
    hasApplyPublish.value === true &&
    !isPublishDisabled.value &&
    isPermission.value?.publish &&
    isPermission.value?.authorizedApprover
  );
});

/**
 * 点击发布
 */
function handlePublish() {
  let uncheck =
    !uploadStauts.value ||
    !canPublish.value ||
    (
      !hasApplyPublish.value &&
      published.value !== 1
    ) ||
    (
      !isPermission.value
        ?.authorizedApprover &&
      hasApplyPublish.value &&
      detailData?.value.sceneType ===
        'global'
    );

  if (uncheck) {
    return;
  }

  if (
    (
      selectedType.value === 'global' ||
      selectedType.value === 'strategy'
    ) &&
    !uploadFile.value.length
  ) {
    ElMessage.warning(
      t('config.publish-uploadTip'),
    );

    return;
  }

  isShowDeleCardDialog.value = true;

  // 策略 / MSSC
  if (
    selectedType.value === 'strategy' ||
    selectedType.value === 'mssc'
  ) {
    sendEmail.value = false;
  } else {
    sendEmail.value = true;
  }

  if (
    published.value != 1 &&
    selectedType.value === 'global'
  ) {
    publishText.value =
      locale.value === 'en-US'
        ? 'Approve Publish'
        : '同意发布';
  } else {
    sendEmail.value = false;
    publishText.value = '';
  }
}

function openApplyLink() {
  showLog();
}

/**
 * 申请发布弹窗
 */
const isShowApplydDialog = ref(false);

/**
 * 撤回发布申请弹窗
 */
const isShowWithdrawDialog = ref(false);
const withdrawStatement = ref('');
const withdrawLoading = ref(false);

/**
 * 点击撤回发布申请
 */
function handleWithdrawPublish() {
  withdrawStatement.value = '';
  isShowWithdrawDialog.value = true;
}

/**
 * 关闭撤回发布申请弹窗
 */
function closeWithdrawDialog() {
  if (withdrawLoading.value) {
    return;
  }

  isShowWithdrawDialog.value = false;
  withdrawStatement.value = '';
}

/**
 * 确认撤回发布申请
 */
async function confirmWithdrawPublish() {
  if (withdrawLoading.value) {
    return;
  }

  const statement =
    withdrawStatement.value.trim();

  if (!statement) {
    return ElMessage.warning(
      locale.value === 'en-US'
        ? 'Please enter the withdrawal statement.'
        : '请输入撤回声明。',
    );
  }

  withdrawLoading.value = true;

  try {
    const succeeded =
      await withdrawPublish(statement);

    if (!succeeded) {
      return;
    }

    ElMessage.success(
      locale.value === 'en-US'
        ? 'Publish application withdrawn successfully.'
        : '发布申请撤回成功。',
    );

    isShowWithdrawDialog.value = false;
    withdrawStatement.value = '';

    refresh();
  } finally {
    withdrawLoading.value = false;
  }
}

/**
 * 点击申请发布
 */
function handleApplyPublish() {
  ApproveValue.value = [];

  getApproverList();

  let uncheck = hasApplyPublish.value;

  if (uncheck) {
    return;
  }

  if (
    (
      selectedType.value === 'global' ||
      selectedType.value === 'strategy'
    ) &&
    !uploadFile.value.length
  ) {
    ElMessage.warning(
      t('config.publish-uploadTip'),
    );

    return;
  }

  isShowApplydDialog.value = true;
}

/**
 * 确认申请发布
 */
async function confirmApply() {
  if (!ApproveValue.value.length) {
    return ElMessage.warning(
      locale.value === 'en-US'
        ? 'Please select Approver.'
        : '请选择权签人。',
    );
  }

  await applyPublish();

  nextTick(() => {
    isShowApplydDialog.value = false;

    refresh();
  });
}

/**
 * 打开链接
 */
function openLink(url, target = '_blank') {
  const link =
    document.createElement('a');

  link.href = url;
  link.target = target;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);
}

/**
 * 下载资源
 */
const downloadResource = (value) => {
  let a = document.createElement('a');

  a.href = value;

  document.body.appendChild(a);

  a.click();

  document.body.removeChild(a);
};

/**
 * 下载模板
 */
async function downloadTemplate() {
  let params = {
    pageNum: 1,
    templateGroup: 'solution_topic',
    nameCn: '',
    pageSize: 999,
  };

  let res = await proxy.$axios.post(
    `${proxy.INTERFACE.getExpcloudDomain()}/ugtm/api/v1/templateFile/getTemplateList`,
    params,
  );

  let item = res.data.data.list[0];

  downloadResource(
    item.ugtmFileInfoQuery.downloadUrl,
  );
}

/**
 * 获取业务目录
 */
const getSceneCatalogNameCn = async (
  item,
) => {
  let l1 = '';

  let sceneCatalogArr = [];

  let res = [];

  if (
    item.stPatternAndProfitCodeList
      ?.length
  ) {
    item.stPatternAndProfitCodeList.map(
      (sceneCatalog) => {
        if (sceneCatalog.level === 1) {
          l1 =
            locale.value === 'en-US'
              ? sceneCatalog.nameEn
              : sceneCatalog.nameCn;
        } else {
          sceneCatalogArr.push(
            locale.value === 'en-US'
              ? sceneCatalog.nameEn
              : sceneCatalog.nameCn,
          );
        }
      },
    );

    if (sceneCatalogArr?.length) {
      sceneCatalogArr.map((v) => {
        if (v) {
          res.push(`${l1}>${v}`);
        }
      });
    } else {
      res.push(l1);
    }

    return res.join(';');
  }
};

/**
 * 用户组件字段映射
 */
const defaultProperty = ref({
  userNameEn: 'displayNameEn',
  userAccount: 'userAccount',
  userNameCn: 'displayNameCn',
});

/**
 * Router
 */
const showLogDialog = ref(false);

const showIframeFull = computed(() => {
  return store.getters.showIframeFull;
});

const props = defineProps([]);

/**
 * Review
 */
const textarea = ref('');

const trialReport = ref('');

const publishText = ref('');

const fullBtnRef = ref(null);

function fullIframe() {
  fullBtnRef?.value?.fullIframe();
}

/**
 * ST ID
 */
let stId = ref('st00001');

if (route.query.stId) {
  // 有值，细分市场 id
  stId.value = route.query.stId;
}

/**
 * 子场景 ID
 */
const subId = ref(null);

/**
 * 切换 Tab
 */
const setActiveTab = (index, tab) => {
  activeTab.value = index;

  if (index === 'main') {
    subId.value = null;

    setIframeUrl(stId.value);
  } else {
    subId.value = tab.id;

    setIframeUrl(tab.id);
  }
};

/**
 * API 数据
 */
const apiData = ref(null);

const selectedType = ref('');

/**
 * 普通目录转字符串
 */
const toStringName = (value) => {
  let tempArr = [];

  if (
    Array.isArray(value) &&
    value.length
  ) {
    value.forEach((element) => {
      let user =
        locale.value === 'en-US'
          ? element.nameEn
          : element.nameCn;

      tempArr.push(user);
    });
  }

  let nameString = '';

  if (tempArr.length >= 1) {
    nameString = tempArr.join(';');
  }

  return nameString;
};

/**
 * 行业目录转字符串
 */
const toIndustryStringName = (value) => {
  let tempArr = [];

  if (
    Array.isArray(value) &&
    value.length
  ) {
    value.forEach((element) => {
      let user;

      user =
        locale.value === 'en-US'
          ? element.nameEn
          : element.nameCn;

      tempArr.push(user);
    });
  }

  let nameString = '';

  if (tempArr.length >= 1) {
    nameString = tempArr.join(';');
  }

  return nameString;
};

/**
 * Source
 */
const toSourceName = async (
  value,
  rawData,
) => {
  if (
    Array.isArray(value) &&
    value.length
  ) {
    return (
      (
        locale.value === 'en-US'
          ? value?.[0]?.nameEn
          : value?.[0]?.nameCn
      ) || '--'
    );
  }

  return '--';
};

/**
 * 子场景列表
 */
let subList = ref([]);

const processSubList = (value) => {
  let list = [];

  if (
    value &&
    value.length
  ) {
    value.forEach((item) => {
      list.push({
        displayNameCn: item.nameCn,
        displayNameEn: item.nameEn,
        userAccount: '',
        id: item.id,
      });
    });
  }

  return list;
};

/**
 * 字段处理器
 */
const fieldProcessors = {
  regionalCollaborators: (value) =>
    value,

  stRegionalOwners: (value) =>
    value,

  stOwners: (value) =>
    value,

  stMembers: (value) =>
    value,

  stIndustryCatalogCodeList: (
    value,
  ) => toIndustryStringName(value),

  stSectorCatalogCodeList: (value) =>
    toStringName(value),

  marketSegmentCodeList: (value) =>
    toStringName(value),

  scenarioDimensionList: (value) =>
    toStringName(value),

  stNetworkSceneCatalogCodeList: (
    value,
    item,
  ) => toSourceName(value),

  stPatternAndProfitCodeList: async (
    value,
    item,
  ) => {
    let res =
      await getSceneCatalogNameCn(item);

    return res;
  },

  childrents: (value, item) =>
    processSubList(value),

  planPublishedDate: (value, item) => {
    return (
      item.planPublishedDate || '--'
    );
  },
};

/**
 * 在指定 key 后插入字段
 */
function insertAfterId(
  arr,
  targetKey,
  newItems,
) {
  const result = arr.slice();

  const index = result.findIndex(
    (item) => item.key === targetKey,
  );

  if (index !== -1) {
    const itemsToInsert =
      Array.isArray(newItems)
        ? newItems
        : [newItems];

    result.splice(
      index + 1,
      0,
      ...itemsToInsert,
    );
  }

  return result;
}

/**
 * 普通弹窗按钮
 */
const editTaskDialogBtnInfo = computed(
  () => {
    return {
      cancel: {
        show: true,
        text: t('config.cancel'),
      },

      confirm: {
        show: true,
        text: t('config.confirm'),
      },
    };
  },
);

/**
 * 撤回发布申请弹窗按钮
 */
const withdrawDialogBtnInfo = computed(
  () => {
    return {
      cancel: {
        show: true,
        text: t('config.cancel'),
        disabled:
          withdrawLoading.value,
      },

      confirm: {
        show: true,
        text: t('config.confirm'),
        loading:
          withdrawLoading.value,
        disabled:
          withdrawLoading.value,
      },
    };
  },
);

/**
 * 日志弹窗按钮
 */
const editLogDialogBtnInfo = computed(
  () => {
    return {
      cancel: {
        show: true,
        text: t('config.cancel'),
      },

      confirm: {
        show: false,
        text: t('config.confirm'),
      },
    };
  },
);

/**
 * 不同 ST 类型字段配置
 */
const typeConfig = computed(() => {
  return {
    strategy: {
      label: '策略',

      fields: [
        {
          key:
            locale.value === 'en-US'
              ? 'sceneTypeNameEn'
              : 'sceneTypeNameCn',

          label: t('config.Category'),
        },

        {
          key:
            locale.value === 'en-US'
              ? 'businessTypeNameEn'
              : 'businessTypeNameCn',

          label: t(
            'config.Business Domain',
          ),
        },

        {
          key: 'nameCn',
          label: t(
            'config.Chinese Name',
          ),
        },

        {
          key: 'nameEn',
          label: t(
            'config.English Name',
          ),
        },

        {
          key: 'stOwners',
          label: t('config.Owner'),
        },

        {
          key: 'planPublishedDate',
          label:
            locale.value === 'en-US'
              ? 'Planned Publish Month'
              : '规划上线时间',
        },

        // {
        //   key: "regionalCollaborators",
        //   label:t('config.Regional Collaborator')
        // },

        {
          key: 'childrents',
          label: t(
            'config.Sub-Scenario',
          ),
        },
      ],
    },

    region: {
      label: '区域',

      fields: [
        {
          key:
            locale.value === 'en-US'
              ? 'sceneTypeNameEn'
              : 'sceneTypeNameCn',

          label: t('config.Category'),
        },

        {
          key:
            locale.value === 'en-US'
              ? 'stSceneTypeNameEn'
              : 'stSceneTypeNameCn',

          label:
            locale.value === 'en-US'
              ? 'S.T.type'
              : 'S.T.类型',
        },

        {
          key:
            locale.value === 'en-US'
              ? 'businessTypeNameEn'
              : 'businessTypeNameCn',

          label: t(
            'config.Business Domain',
          ),
        },

        {
          key:
            locale.value === 'en-US'
              ? 'regionNameEn'
              : 'regionNameCn',

          label: t('config.Region'),
        },

        {
          key:
            'stIndustryCatalogCodeList',

          label: t(
            'config.Industry Catalog',
          ),
        },

        // 业务BU

        {
          key: 'nameCn',

          label: t(
            'config.Chinese Name',
          ),
        },

        {
          key: 'nameEn',

          label: t(
            'config.English Name',
          ),
        },

        {
          key: 'stOwners',

          label: t('config.Owner'),
        },

        {
          key: 'stRegionalOwners',

          label: t(
            'config.stRegionalOwners',
          ),
        },

        {
          key: 'stRegionalAdmins',

          label: t(
            'config.region member',
          ),
        },

        {
          key: 'planPublishedDate',

          label:
            locale.value === 'en-US'
              ? 'Planned Publish Month'
              : '规划上线时间',
        },

        {
          key: 'childrents',

          label: t(
            'config.Sub-Scenario',
          ),
        },
      ],
    },

    mssc: {
      label: 'MSSC',

      fields: [
        {
          key:
            locale.value === 'en-US'
              ? 'sceneTypeNameEn'
              : 'sceneTypeNameCn',

          label: t('config.Category'),
        },

        {
          key:
            locale.value === 'en-US'
              ? 'businessTypeNameEn'
              : 'businessTypeNameCn',

          label: t(
            'config.Business Domain',
          ),
        },

        {
          key: 'nameCn',

          label: t(
            'config.Chinese Name',
          ),
        },

        {
          key: 'nameEn',

          label: t(
            'config.English Name',
          ),
        },

        {
          key: 'stOwners',

          label: t('config.Owner'),
        },

        {
          key: 'planPublishedDate',

          label:
            locale.value === 'en-US'
              ? 'Planned Publish Month'
              : '规划上线时间',
        },

        {
          key: 'childrents',

          label: t(
            'config.Sub-Scenario',
          ),
        },
      ],
    },

    global: {
      label: '全球',

      fields: [
        {
          key:
            locale.value === 'en-US'
              ? 'sceneTypeNameEn'
              : 'sceneTypeNameCn',

          label: t('config.Category'),
        },

        {
          key:
            locale.value === 'en-US'
              ? 'stSceneTypeNameEn'
              : 'stSceneTypeNameCn',

          label:
            locale.value === 'en-US'
              ? 'S.T.type'
              : 'S.T.类型',
        },

        {
          key:
            locale.value === 'en-US'
              ? 'businessTypeNameEn'
              : 'businessTypeNameCn',

          label: t(
            'config.Business Domain',
          ),
        },

        // {
        //   key: 'stNetworkSceneCatalogCodes',
        //   label: t('config.Business Catalog')
        // },

        {
          key:
            'stIndustryCatalogCodeList',

          label: t(
            'config.Industry Catalog',
          ),
        },

        // 业务BU

        {
          key: 'nameCn',

          label: t(
            'config.Chinese Name',
          ),
        },

        {
          key: 'nameEn',

          label: t(
            'config.English Name',
          ),
        },

        {
          key: 'stOwners',

          label: t('config.Owner'),
        },

        {
          key: 'stRegionalOwners',

          label: t(
            'config.stRegionalOwners',
          ),
        },

        {
          key: 'archivist',

          label: t(
            'config.Archivist',
          ),
        },

        // {
        //   key: "regionalCollaborators",
        //   label:t('config.Regional Collaborator')
        // },

        {
          key:
            'stNetworkSceneCatalogCodeList',

          label: t('config.Source'),
        },

        {
          key:
            'marketSegmentCodeList',

          label: t(
            'config.Market Segment Tags',
          ),
        },

        {
          key: 'planPublishedDate',

          label:
            locale.value === 'en-US'
              ? 'Planned Publish Month'
              : '规划上线时间',
        },

        {
          key:
            locale.value === 'en-US'
              ? 'usageTypeNameEn'
              : 'usageTypeNameCn',

          label: t('config.Usage'),
        },

        {
          key: 'childrents',

          label: t(
            'config.Sub-Scenario',
          ),
        },
      ],
    },
  };
});

/**
 * 当前展示字段
 */
const currentFields = computed(() => {
  if (
    detailData?.value?.stSceneType ===
    'PatternAndProfit'
  ) {
    let fields = [
      ...typeConfig.value[
        selectedType.value
      ]?.fields,
    ];

    let temp = insertAfterId(
      fields,
      locale.value === 'en-US'
        ? 'businessTypeNameEn'
        : 'businessTypeNameCn',
      {
        key:
          'stPatternAndProfitCodeList',

        label: t(
          'config.Business Catalog',
        ),
      },
    );

    return temp;
  }

  if (
    detailData?.value
      ?.businessTypeNameCn === '企业' ||
    detailData?.value
      ?.businessTypeNameCn ===
      '运营商 & 企业'
  ) {
    let fields = [
      ...typeConfig.value[
        selectedType.value
      ]?.fields,
    ];

    let temp = insertAfterId(
      fields,
      'stIndustryCatalogCodeList',
      {
        key:
          'stSectorCatalogCodeList',

        label: t(
          'config.Industry List',
        ),
      },
    );

    if (
      detailData.value.sceneType ===
      'global'
    ) {
      return insertAfterId(
        temp,
        'stIndustryCatalogCodeList',
        {
          key:
            'scenarioDimensionList',

          label:
            locale.value === 'en-US'
              ? 'Enterprise Scenario Dimension'
              : '企业场景维度',
        },
      );
    }

    return temp;
  }

  return (
    typeConfig.value[
      selectedType.value
    ]?.fields || []
  );
});

/**
 * 按业务类型分组
 */
function groupByType(arr) {
  const typeKey =
    locale.value === 'en-US'
      ? 'displayBusinessTypeNameEn'
      : 'displayBusinessTypeNameCn';

  const groups = {};

  arr.forEach((item) => {
    const type =
      item[typeKey] ?? 'unknown';

    if (!groups[type]) {
      groups[type] = [];
    }

    groups[type].push(item);
  });

  return groups;
}

/**
 * 当前父 ST
 */
const currentParentSt = ref({
  uniteId: '',

  isShowIcon: false,

  isShowLeftIcon: false,

  activeIndex: 0,

  isShowRightIcon: true,

  scrollLeft: 0,

  scrollWidth: 1000,
});

/**
 * ST 详情
 */
const detailData = ref(null);

/**
 * 查询 ST 详情
 */
const getDetail = async () => {
  let params = {
    pageNum: 1,

    pageSize: 1,

    id: stId.value,
  };

  return proxy.$axios
    .post(
      `ugtm/api/v1/solutionTopic/query/original/detail`,
      params,
    )
    .then(async (res) => {
      if (
        Number(res.status) === 200
      ) {
        let data =
          res.data.data.records[0];

        permission.value =
          data.permission;

        detailData.value = data;

        selectedType.value =
          data.sceneType;

        apiData.value =
          await processApiData(data);

        published.value =
          data.state;

        hasApplyStatus.value =
          data.hasApplyPublish;

        // === 1;

        domain =
          data.businessType ===
          'operator'
            ? 'CNBG'
            : 'EBG';

        subList.value = [];

        if (subList.value.length) {
          setActiveTab(
            0,
            subList.value[0],
          );
        } else {
          subId.value = stId.value;

          setIframeUrl(stId.value);
        }
      }

      statusShow.value = true;
    })
    .catch((err) => {});
};

/**
 * 发布信息
 */
const rejectionOpinionForm =
  ref('');

const applyNotesForm = ref('');

const publishTextForm = ref('');

/**
 * 格式化账号
 */
function formatAccount(acc) {
  if (
    !acc ||
    typeof acc !== 'string'
  ) {
    return '';
  }

  // 防御：长度为 0 或 1 的情况
  if (acc.length <= 1) {
    return acc.toUpperCase();
  }

  return acc
    .slice(1)
    .toUpperCase();
}

/**
 * 根据当前语言返回显示名
 *
 * 优先当前语种，
 * 没有则回退另一语种，
 * 最后回退账号。
 */
function getDisplayNameByLocale(item) {
  if (locale.value === 'en-US') {
    return (
      item.displayNameEn?.trim?.() ||
      item.displayNameCn?.trim?.() ||
      ''
    );
  }

  return (
    item.displayNameCn?.trim?.() ||
    item.displayNameEn?.trim?.() ||
    ''
  );
}

/**
 * 最终展示：
 * 显示名 + 账号
 */
function getDisplayLabel(item) {
  const name =
    getDisplayNameByLocale(item);

  const acc = formatAccount(
    item.userAccount,
  );

  if (name && acc) {
    return `${name} ${acc}`;
  }

  return name || acc || '';
}

/**
 * 获取权签人
 */
const getApproverList = async () => {
  proxy.$axios
    .get(
      `/ugtm/api/v1/solutionTopic/getStAuthorizedApproverList?stId=${stId.value}`,
    )
    .then((res) => {
      if (
        Number(res.status) === 200
      ) {
        ApproveOptions.value =
          res?.data?.data || [];
      }
    })
    .catch((err) => {});
};

/**
 * 获取发布详情
 */
const getPublishDetail = async () => {
  proxy.$axios
    .get(
      `ugtm//api/v1/solutionTopic/query/lastPublishedFiles?stId=${stId.value}`,
    )
    .then((res) => {
      if (
        Number(res.status) === 200
      ) {
        uploadFile.value =
          res?.data?.data?.files || [];

        trialUploadFile.value =
          res?.data?.data
            ?.trialReportFiles || [];

        textarea.value =
          res.data.data.remark;

        trialReport.value =
          res.data.data
            .trialReportRemark || '';

        publishTextForm.value =
          res.data.data.publishNotes;

        rejectionOpinionForm.value =
          res.data.data
            .rejectionOpinion;

        applyNotesForm.value =
          res.data.data.applyNotes;
      }
    })
    .catch((err) => {});
};

/**
 * 刷新
 */
const refresh = () => {
  showLogDialog.value = false;

  applyNotes.value =
    applyDefaultText;

  rejectionOpinion.value = '';

  getDetail();

  getPublishDetail();
};

/**
 * 统一处理 API 数据
 */
const processApiData = async (
  rawData,
) => {
  let processedData = {};

  for (let key in rawData) {
    if (fieldProcessors[key]) {
      processedData[key] =
        await fieldProcessors[key](
          rawData[key],
          rawData,
        );
    } else {
      processedData[key] =
        rawData[key] || t('NoData');
    }
  }

  return processedData;
};

getPublishDetail();

/**
 * iframe
 */
const refreshIframe = ref(true);

const farmeStEmbed = ref('');

const urlstore =
  usesubsystemStore();

let domain = 'CNBG';

/**
 * 上传文件
 */
const uploadFile = ref([]);

const trialUploadFile = ref([]);

/**
 * Review Minutes 上传回调
 */
const uploadSuccess = (fileInfo) => {
  uploadFile.value = fileInfo;
};

/**
 * Trial Report 上传回调
 */
const trialUploadSuccess = (
  fileInfo,
) => {
  trialUploadFile.value = fileInfo;
};

/**
 * 发布
 */
function publish() {
  publishLoading.value = true;

  if (!sendEmail.value) {
    notifyStakeholders.value = false;

    notifyFollowers.value = false;
  }

  if (!published.value) {
    notifyFollowers.value = false;
  }

  let params = {
    stEntityId: stId.value,

    remark: textarea.value,

    fileIds: uploadFile.value.map(
      (item) => item.id,
    ),

    publishNotes: publishText.value,

    applyNotes: applyNotes.value,

    sendEmail: sendEmail.value,

    ccToOtherRelatedPerson:
      notifyStakeholders.value,

    bccToFollowers:
      notifyFollowers.value,

    trialReportRemark:
      trialReport.value,

    trialReportFileIds:
      trialUploadFile.value.map(
        (item) => item.id,
      ),

    applyRepublish:
      isAgreeMode.value
        ? true
        : false,
  };

  proxy.$axios
    .post(
      `ugtm/api/v1/solutionTopic/publishSt`,
      params,
    )
    .then((res) => {
      if (
        Number(res.status) === 200
      ) {
        let data = res.data;

        // 增加业务状态码判断
        if (
          data &&
          Number(data.code) === 200
        ) {
          const getMessageText = (
            locale,
            isAgreeMode,
          ) => {
            if (locale === 'en-US') {
              return isAgreeMode
                ? 'S.T. approved. Redirecting to preview page...'
                : 'S.T. published. Redirecting to preview page...';
            }

            return isAgreeMode
              ? 'S.T.审批通过,即将跳转到预览页面...'
              : 'S.T.已发布成功,即将跳转到预览页面...';
          };

          const messageText =
            getMessageText(
              locale.value,
              isAgreeMode.value,
            );

          ElMessage.success(
            messageText,
          );

          setTimeout(() => {
            const url =
              `/stPreview?stId=${stId.value}` +
              `&locale=${locale.value}`;

            window.location.href = url;
          }, 1000);
        } else {
          let errorMsg =
            locale.value === 'en-US'
              ? data.messageEN ||
                'Operation failed'
              : data.messageCN ||
                '操作失败';

          ElMessage({
            message: errorMsg,
            type: 'warning',
          });
        }
      }
    })
    .catch((err) => {})
    .finally(() => {
      publishLoading.value = false;
    });
}

/**
 * 申请发布
 */
async function applyPublish() {
  if (!sendEmail.value) {
    notifyStakeholders.value = false;

    notifyFollowers.value = false;
  }

  if (!published.value) {
    notifyFollowers.value = false;
  }

  let params = {
    stEntityId: stId.value,

    remark: textarea.value,

    fileIds: uploadFile.value.map(
      (item) => item.id,
    ),

    applyNotes: applyNotes.value,

    trialReportRemark:
      trialReport.value,

    trialReportFileIds:
      trialUploadFile.value.map(
        (item) => item.id,
      ),

    authorizedApproverList:
      ApproveOptions.value.filter(
        (o) =>
          ApproveValue.value.includes(
            o.userAccount,
          ),
      ),
  };

  await proxy.$axios
    .post(
      `/ugtm/api/v1/solutionTopic/applyPublish`,
      params,
    )
    .then((res) => {
      if (
        Number(res.status) === 200
      ) {
        return ElMessage.success(
          locale.value === 'en-US'
            ? 'Release application submitted successfully.'
            : '申请发布成功',
        );

        getDetail();

        getPublishDetail();
      }
    })
    .catch((err) => {});
}

/**
 * 撤回发布申请
 *
 * TODO: 后端接口确定后，替换下面的占位地址和参数字段。
 */
async function withdrawPublish(statement) {
  const params = {
    stEntityId: stId.value,
    withdrawStatement: statement,
  };

  try {
    const res = await proxy.$axios.post(
      `/ugtm/api/v1/solutionTopic/withdrawPublish`,
      params,
    );

    const responseData = res?.data;
    const isHttpSuccess =
      Number(res?.status) === 200;
    const isBusinessSuccess =
      responseData?.code == null ||
      Number(responseData.code) === 200;

    if (
      isHttpSuccess &&
      isBusinessSuccess
    ) {
      return true;
    }

    ElMessage.warning(
      locale.value === 'en-US'
        ? responseData?.messageEN ||
            'Failed to withdraw the publish application.'
        : responseData?.messageCN ||
            '撤回发布申请失败。',
    );

    return false;
  } catch (err) {
    ElMessage.error(
      locale.value === 'en-US'
        ? 'Failed to withdraw the publish application.'
        : '撤回发布申请失败。',
    );

    return false;
  }
}

/**
 * 保存 Review 信息
 */
function saveStatus() {
  let params = {
    stEntityId: stId.value,

    remark: textarea.value,

    trialReportRemark:
      trialReport.value,

    fileIds: uploadFile.value.map(
      (item) => item.id,
    ),

    trialReportFileIds:
      trialUploadFile.value.map(
        (item) => item.id,
      ),
  };

  proxy.$axios
    .post(
      `ugtm/api/v1/solutionTopic/saveStReviewInfo`,
      params,
    )
    .then((res) => {
      if (
        Number(res.status) === 200
      ) {
        ElMessage.success(
          t(
            'config.save-successfully',
          ),
        );
      }
    })
    .catch((err) => {});
}

/**
 * 驳回发布申请
 */
async function rejectPublish() {
  if (!rejectionOpinion.value) {
    return ElMessage.warning(
      locale.value === 'en-US'
        ? 'Please enter your objection.'
        : '请输入反驳意见',
    );
  }

  let params = {
    stEntityId: stId.value,

    rejectionOpinion:
      rejectionOpinion.value,
  };

  await proxy.$axios
    .post(
      `/ugtm/api/v1/solutionTopic/rejectPublish`,
      params,
    )
    .then((res) => {
      if (
        Number(res.status) === 200
      ) {
        const messageText =
          locale.value === 'en-US'
            ? 'Rejected. Redirecting to preview page...'
            : '已驳回,即将跳转到预览页面...';

        ElMessage.success(
          messageText,
        );

        setTimeout(() => {
          const url =
            `/stPreview?stId=${stId.value}` +
            `&locale=${locale.value}`;

          window.location.href = url;
        }, 1000);
      }
    })
    .catch((err) => {});

  showRejectDialog.value = false;

  refresh();
}

/**
 * 当前语言转换成 iframe 需要格式
 */
function getLanguageFromUrl() {
  let lang =
    locale.value === 'en-US'
      ? 'en_US'
      : 'zh_CN';

  return lang;
}

/**
 * 构建 iframe URL
 */
const buildIframeSrc = (
  baseUrl,
  queryParams,
) => {
  let fullUrl = baseUrl;

  // 协议相对地址
  if (baseUrl.startsWith('//')) {
    fullUrl = 'https:' + baseUrl;
  }

  // 普通域名
  else if (
    !/^(https?:)?\/\//i.test(
      baseUrl,
    )
  ) {
    fullUrl =
      'https://' + baseUrl;
  }

  const url = new URL(fullUrl);

  let lang =
    getLanguageFromUrl();

  url.searchParams.set(
    'locale',
    lang,
  );

  url.searchParams.set(
    'isEdit',
    true,
  );

  // 返回协议相对地址
  return url
    .toString()
    .replace(/^https?:/, '');
};

/**
 * 设置 ST iframe
 */
function setIframeUrl(id) {
  let url =
    urlstore.subsystemdata[
      'st-embed'
    ] &&
    urlstore.subsystemdata[
      'st-embed'
    ].url;

  if (url) {
    url = buildIframeSrc(
      url
        .replace(
          /\$\{id\}/g,
          id,
        )
        .replace(
          /\$\{domain\}/g,
          domain,
        ),
    );

    farmeStEmbed.value = url;
  }

  refreshIframe.value = false;

  nextTick(() => {
    refreshIframe.value = true;
  });
}

/**
 * 监听 subsystem URL
 */
watch(
  () =>
    urlstore.subsystemdata[
      'st-embed'
    ],

  async (value) => {
    if (value) {
      await getDetail();

      reportEvent({
        eventLabel:
          'view_stPlannedPage',

        eventCategory:
          'ugtmplatform',

        eventAction:
          'view_st',

        eventData: {
          id: stId.value,

          nameCn:
            detailData.value.nameCn,

          nameEn:
            detailData.value.nameEn,

          businessType:
            detailData.value
              .businessType,

          sceneType:
            selectedType.value,

          url: location.href,
        },
      });
    }

    // setIframeUrl();
  },

  {
    immediate: true,
  },
);

/**
 * 监听语言切换
 */
watch(locale, async () => {
  setIframeUrl(stId.value);

  apiData.value =
    await processApiData(
      detailData.value,
    );
});

/**
 * 新增反馈 / 配置
 */
function addFeedBack(id) {
  let feedbackNo = '';

  let approvalPopupWindow =
    document.getElementById(
      'feedBack',
    );

  approvalPopupWindow &&
    approvalPopupWindow.parentNode.removeChild(
      approvalPopupWindow,
    );

  let url =
    urlstore.subsystemdata[
      'st-configCard'
    ].url;

  url = buildIframeSrc(
    url
      .replace(
        /\$\{id\}/g,
        id,
      )
      .replace(
        /\$\{domain\}/g,
        domain,
      ),
  );

  let feedbacktable = url;

  // feedbacktable =
  // 'https://threecloud.test.huawei.com/index?locale=zh_CN#/person/position?position=workspace%2FFeedbackManagement&currId=agent&tabId=0@chn '

  let iframe =
    document.createElement(
      'iframe',
    );

  iframe.src = feedbacktable;

  // 需判断当前环境 test、beta、现网和语言
  // zh_CN / en_US

  iframe.id = 'feedBack';

  document.body.appendChild(
    iframe,
  );
}

/**
 * iframe postMessage
 */
const messageFn = (msg) => {
  if (
    msg &&
    msg.data &&
    msg.data.type ===
      'ST_CONFIG_DIALOG_CLOSE'
  ) {
    let feedbackPageWindow =
      document.getElementById(
        'feedBack',
      );

    feedbackPageWindow &&
      feedbackPageWindow.parentNode.removeChild(
        feedbackPageWindow,
      );

    refreshIframe.value = false;

    nextTick(() => {
      refreshIframe.value = true;
    });
  }
};

/**
 * 是否直接进入页面
 */
const isDirectAccess = ref(null);

onMounted(() => {
  window.addEventListener(
    'message',
    messageFn,
  );

  isDirectAccess.value =
    window.history.state.back ===
    null;
});

/**
 * 返回首页
 */
function backTo() {
  let lang =
    locale.value === 'en-US'
      ? 'en-US'
      : 'cn-ZH';

  let filterParams =
    store.getters.filterObj || {};

  if (
    !store.getters.filterObj
      ?.sceneType
  ) {
    filterParams = {
      sceneType:
        detailData.value.sceneType,

      businessType:
        detailData.value
          .businessType,

      stIndustryCatalogCode:
        detailData.value.stIndustryCatalogCodes.split(
          ',',
        )[0],
    };

    if (
      detailData.value.sceneType ===
      'region'
    ) {
      filterParams.regionHeadCode =
        detailData.value.regionCode;
    }

    if (
      detailData.value.sceneType ===
      'global'
    ) {
      filterParams.usageType =
        detailData.value.usageType;
    }

    filterParams.backTo = true;

    store.commit(
      'setFilterObj',
      filterParams,
    );
  } else {
    filterParams.backTo = true;

    store.commit(
      'setFilterObj',
      filterParams,
    );
  }

  router.push({
    path: '/',

    query: {
      locale: lang,

      workbenchTab:
        'SolutionTopicGTM',
    },
  });
}

/**
 * 页面卸载
 */
onUnmounted(() => {
  window.removeEventListener(
    'message',
    messageFn,
  );

  let stDialogPop =
    document.getElementById(
      'stDialog',
    );

  stDialogPop &&
    stDialogPop.parentNode.removeChild(
      stDialogPop,
    );
});

/**
 * 发布确认
 */
function confirmDeleteCard() {
  publish();

  nextTick(() => {
    isShowDeleCardDialog.value =
      false;
  });
}

/**
 * Region Code
 */
const regionCode = computed(() => {
  let code = '';

  if (
    route.query.referenceStId &&
    detailData.value
      ?.referenceInfoList?.length
  ) {
    const curRegion =
      detailData.value.referenceInfoList.find(
        (v) =>
          v.id ===
          route.query.referenceStId,
      );

    if (curRegion) {
      code =
        curRegion.regionCode;
    }
  }

  return code;
});
</script>
